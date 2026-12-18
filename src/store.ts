// Shared, non-reactive state written by GSAP ScrollTrigger and read every frame by the 3D scene.
// p: story progress 0..1. extra: pixels scrolled past the story (footer coming into view).
export const scroll = { p: 0, extra: 0 }

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasWebGL = (): boolean => {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}
