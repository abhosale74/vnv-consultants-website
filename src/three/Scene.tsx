import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion, scroll } from '../store'

/*
 * Digital-twin plant node graph:
 * three isometric blueprint plates joined by orthogonal "pipe" data lines,
 * an extruded VNV triangle on top, all inside a translucent cube.
 * Scroll progress (0..1) drives rotation, explode and placement.
 */

const ACCENT = '#0369A1'
const ACCENT_LIGHT = '#38BDF8'
const SLATE = '#475569'
const INK = '#0F172A'

const PLATE = 2.2
const CUBE = 2.9
const NODE_H = 0.16
const PIPE_W = 0.035

// Plate edge colours, base -> top. Matched by the labels in the page.
const PLATE_COLOURS = [SLATE, ACCENT_LIGHT, ACCENT]

// Node positions (x, z) on each plate, base -> top.
const NODES: [number, number][][] = [
  [[-0.65, -0.55], [0.55, -0.45], [0.1, 0.65]],
  [[-0.55, 0.45], [0.65, 0.2], [-0.1, -0.65]],
  [[0.45, 0.55], [-0.55, -0.3], [0.55, -0.6]],
]

// Pipes: [fromLayer, fromNode, toNode] (toLayer = fromLayer + 1).
const PIPES: [number, number, number][] = [
  [0, 0, 2], [0, 1, 1], [0, 2, 0],
  [1, 0, 1], [1, 1, 0], [1, 2, 2],
]
const SEGS_PER_PIPE = 4

// Keyframes at scroll 0, .25, .5, .75, 1
type Key = { ry: number; rx: number; ex: number; x: number; y: number; s: number }
const PI = Math.PI
const KEYS: Key[] = [
  { ry: 0, rx: 0, ex: 0, x: 1, y: 0, s: 1.0 },          // hero: three quarters
  { ry: -PI / 2 - PI / 4, rx: 0, ex: 0.1, x: 1, y: 0, s: 0.95 }, // turned to its side
  { ry: -PI * 0.9, rx: 0.1, ex: 1, x: 1, y: 0, s: 0.9 },      // exploded
  { ry: PI * 0.75 - 2 * PI, rx: 0, ex: 0, x: 1, y: 0, s: 0.95 }, // back
  { ry: -2 * PI, rx: 0, ex: 0, x: 0, y: 0.2, s: 0.6 }, // centred, front again
]

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function sample(p: number): Key {
  const t = Math.min(Math.max(p, 0), 1) * (KEYS.length - 1)
  const i = Math.min(Math.floor(t), KEYS.length - 2)
  let f = t - i
  f = f * f * (3 - 2 * f)
  const a = KEYS[i]
  const b = KEYS[i + 1]
  return {
    ry: lerp(a.ry, b.ry, f),
    rx: lerp(a.rx, b.rx, f),
    ex: lerp(a.ex, b.ex, f),
    x: lerp(a.x, b.x, f),
    y: lerp(a.y, b.y, f),
    s: lerp(a.s, b.s, f),
  }
}

type V3 = [number, number, number]

// Orthogonal route between a node on one plate and a node on the next.
function route(spacing: number, [layer, from, to]: [number, number, number]): V3[] {
  const ya = (layer - 1) * spacing + 0.025 + NODE_H
  const yb = layer * spacing + 0.025
  const ym = (ya + yb) / 2
  const [xa, za] = NODES[layer][from]
  const [xb, zb] = NODES[layer + 1][to]
  return [[xa, ya, za], [xa, ym, za], [xb, ym, za], [xb, ym, zb], [xb, yb, zb]]
}

function pointAlong(pts: V3[], t: number): V3 {
  const lens = pts.slice(1).map((p, i) =>
    Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]) + Math.abs(p[2] - pts[i][2]))
  let d = t * lens.reduce((a, b) => a + b, 0)
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const f = lens[i] ? Math.min(d / lens[i], 1) : 0
      const a = pts[i]
      const b = pts[i + 1]
      return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)]
    }
    d -= lens[i]
  }
  return pts[pts.length - 1]
}

function useGeometries() {
  return useMemo(() => {
    const plate = new THREE.BoxGeometry(PLATE, 0.05, PLATE)
    const plateEdges = new THREE.EdgesGeometry(plate)

    const g: number[] = []
    const h = PLATE / 2
    for (let v = -h + 0.2; v < h - 0.01; v += 0.3) {
      g.push(-h, 0.03, v, h, 0.03, v, v, 0.03, -h, v, 0.03, h)
    }
    const grid = new THREE.BufferGeometry()
    grid.setAttribute('position', new THREE.Float32BufferAttribute(g, 3))

    const node = new THREE.BoxGeometry(0.22, NODE_H, 0.22)
    node.translate(0, NODE_H / 2 + 0.025, 0)
    const nodeEdges = new THREE.EdgesGeometry(node)

    const cube = new THREE.BoxGeometry(CUBE, CUBE, CUBE)
    const cubeEdges = new THREE.EdgesGeometry(cube)

    // Extruded VNV triangle outline (triangle with a triangular hole).
    const tri = (r: number) => [0, 1, 2].map((i) => {
      const a = PI / 2 + (i * 2 * PI) / 3
      return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)
    })
    const shape = new THREE.Shape(tri(0.85))
    shape.holes.push(new THREE.Path(tri(0.55).reverse()))
    const triangle = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false })
    triangle.rotateX(-PI / 2)
    const triangleEdges = new THREE.EdgesGeometry(triangle)

    const unit = new THREE.BoxGeometry(1, 1, 1)
    const pulse = new THREE.BoxGeometry(0.09, 0.09, 0.09)

    return { plate, plateEdges, grid, node, nodeEdges, cube, cubeEdges, triangle, triangleEdges, unit, pulse }
  }, [])
}

function Model() {
  const g = useGeometries()
  const reduced = useMemo(() => prefersReducedMotion(), [])
  const size = useThree((s) => s.size)

  const root = useRef<THREE.Group>(null!)
  const spin = useRef<THREE.Group>(null!)
  const plates = useRef<(THREE.Group | null)[]>([])
  const cube = useRef<THREE.Group>(null!)
  const cubeEdgeMat = useRef<THREE.LineBasicMaterial>(null!)
  const cubeFaceMat = useRef<THREE.MeshStandardMaterial>(null!)
  const tri = useRef<THREE.Group>(null!)
  const pipes = useRef<THREE.InstancedMesh>(null!)
  const pulses = useRef<THREE.InstancedMesh>(null!)

  const tmp = useMemo(() => ({
    o: new THREE.Object3D(),
    right: new THREE.Vector3(),
    up: new THREE.Vector3(),
  }), [])

  useFrame(({ clock, camera }) => {
    const k = sample(scroll.p)
    const t = clock.getElapsedTime()
    const cam = camera as THREE.OrthographicCamera

    // Fit the object to the canvas; on wide screens it sits right of the text.
    const desktop = size.width >= 900
    const zoom = desktop
      ? Math.min(size.height / 7.6, size.width / 13)
      : Math.min(size.height / 7.8, size.width / 6.4)
    cam.lookAt(0, 0, 0)
    if (Math.abs(cam.zoom - zoom) > 0.01) {
      cam.zoom = zoom
      cam.updateProjectionMatrix()
    }

    // Offset in screen space using the camera's right / up axes.
    const viewW = size.width / zoom
    const viewH = size.height / zoom
    const dx = desktop ? k.x * viewW * 0.2 : 0
    // Follow the page up as the footer scrolls in, so the closing text never covers the object.
    const dy = desktop ? k.y * viewH + scroll.extra / zoom : 0
    const float = reduced ? 0 : Math.sin(t * 0.6) * 0.05
    tmp.right.setFromMatrixColumn(cam.matrixWorld, 0)
    tmp.up.setFromMatrixColumn(cam.matrixWorld, 1)
    root.current.position.copy(tmp.right).multiplyScalar(dx).addScaledVector(tmp.up, dy + float)
    root.current.scale.setScalar(k.s)

    spin.current.rotation.set(k.rx, k.ry, 0)

    // Explode
    const spacing = 0.8 + k.ex * 0.9
    plates.current.forEach((p, i) => { if (p) p.position.y = (i - 1) * spacing })
    tri.current.position.y = spacing + 0.35 + k.ex * 0.5
    cube.current.scale.setScalar(1 + k.ex * 0.3)
    cubeEdgeMat.current.opacity = 0.5 - k.ex * 0.4
    cubeFaceMat.current.opacity = 0.05 * (1 - k.ex)

    // Pipes as thin axis-aligned boxes, and data pulses travelling along them.
    const o = tmp.o
    PIPES.forEach((pipe, pi) => {
      const pts = route(spacing, pipe)
      for (let s = 0; s < SEGS_PER_PIPE; s++) {
        const a = pts[s]
        const b = pts[s + 1]
        o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
        o.scale.set(
          Math.abs(b[0] - a[0]) + PIPE_W,
          Math.abs(b[1] - a[1]) + PIPE_W,
          Math.abs(b[2] - a[2]) + PIPE_W,
        )
        o.updateMatrix()
        pipes.current.setMatrixAt(pi * SEGS_PER_PIPE + s, o.matrix)
      }
      const f = reduced ? 0.5 : (t * 0.22 + pi / PIPES.length) % 1
      o.position.set(...pointAlong(pts, f))
      o.scale.setScalar(1)
      o.updateMatrix()
      pulses.current.setMatrixAt(pi, o.matrix)
    })
    pipes.current.instanceMatrix.needsUpdate = true
    pulses.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group ref={root}>
      <group ref={spin}>
        <group ref={cube}>
          <mesh geometry={g.cube}>
            <meshStandardMaterial ref={cubeFaceMat} color={ACCENT_LIGHT} transparent opacity={0.05} depthWrite={false} />
          </mesh>
          <lineSegments geometry={g.cubeEdges}>
            <lineBasicMaterial ref={cubeEdgeMat} color={ACCENT} transparent opacity={0.5} />
          </lineSegments>
        </group>

        {PLATE_COLOURS.map((colour, i) => (
          <group key={i} ref={(el) => { plates.current[i] = el }}>
            <mesh geometry={g.plate}>
              <meshStandardMaterial color="#FFFFFF" transparent opacity={0.7} roughness={0.9} />
            </mesh>
            <lineSegments geometry={g.plateEdges}>
              <lineBasicMaterial color={colour} />
            </lineSegments>
            <lineSegments geometry={g.grid}>
              <lineBasicMaterial color="#94A3B8" transparent opacity={0.45} />
            </lineSegments>
            {NODES[i].map(([x, z], n) => (
              <group key={n} position={[x, 0, z]}>
                <mesh geometry={g.node}>
                  <meshStandardMaterial color="#F1F5F9" roughness={0.6} />
                </mesh>
                <lineSegments geometry={g.nodeEdges}>
                  <lineBasicMaterial color={INK} transparent opacity={0.6} />
                </lineSegments>
              </group>
            ))}
          </group>
        ))}

        <group ref={tri}>
          <mesh geometry={g.triangle}>
            <meshStandardMaterial color={ACCENT} transparent opacity={0.18} depthWrite={false} />
          </mesh>
          <lineSegments geometry={g.triangleEdges}>
            <lineBasicMaterial color={ACCENT} />
          </lineSegments>
        </group>

        <instancedMesh ref={pipes} args={[g.unit, undefined, PIPES.length * SEGS_PER_PIPE]} frustumCulled={false}>
          <meshBasicMaterial color={ACCENT_LIGHT} toneMapped={false} transparent opacity={0.85} />
        </instancedMesh>
        <instancedMesh ref={pulses} args={[g.pulse, undefined, PIPES.length]} frustumCulled={false}>
          <meshBasicMaterial color={ACCENT} toneMapped={false} />
        </instancedMesh>
      </group>
    </group>
  )
}

export default function Scene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      orthographic
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [10, 8, 10], zoom: 80, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      aria-hidden="true"
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <ambientLight intensity={1.6} />
      <directionalLight position={[5, 8, 3]} intensity={1.4} />
      <Model />
    </Canvas>
  )
}
