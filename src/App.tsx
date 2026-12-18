import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FallbackSvg from './components/FallbackSvg'
import Reveal from './components/Reveal'
import { ease } from './motion'
import { About, Contact, Enterprise, Platforms, Services, Why, Work } from './components/Sections'
import { contact } from './content'
import { hasWebGL, prefersReducedMotion, scroll } from './store'
import logoUrl from './assets/vnv-logo.png'
import './App.css'

const Scene = lazy(() => import('./three/Scene'))

const YEAR = new Date().getFullYear()

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]

function Logo({ className }: { className?: string }) {
  return (
    <img
      className={className ? `logo-img ${className}` : 'logo-img'}
      src={logoUrl}
      alt="VNV Consultants"
      width={221}
      height={149}
      decoding="async"
    />
  )
}

// Exploded-view labels; outline colours match the plates in the 3D object.
const LAYERS = [
  { swatch: 's-top', name: 'Engineering software', text: 'Web applications, enterprise Microsoft solutions, and AI and data platforms.' },
  { swatch: 's-mid', name: 'CAD customization & automation', text: '.NET and Python tools for Autodesk, Bentley and Hexagon, built around your standards.' },
  { swatch: 's-base', name: 'Technical services', text: 'Engineering job work and skilled manpower for EPC projects.' },
]

export default function App() {
  const story = useRef<HTMLDivElement>(null)
  const [webgl] = useState(hasWebGL)
  // The 3D only runs while the scroll story is on screen.
  const [active, setActive] = useState(true)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = prefersReducedMotion()
    const tween = gsap.to(scroll, {
      p: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: story.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reduced ? true : 0.8,
      },
    })
    const onScroll = () => {
      const el = story.current
      if (!el) return
      const end = el.offsetTop + el.offsetHeight - window.innerHeight
      scroll.extra = Math.max(0, window.scrollY - end)
      setActive(scroll.extra < window.innerHeight)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="stage" data-off={active ? undefined : 'true'} aria-hidden={webgl ? 'true' : undefined}>
        {webgl ? (
          <Suspense fallback={null}>
            <Scene active={active} />
          </Suspense>
        ) : (
          <FallbackSvg />
        )}
      </div>

      <header className="top">
        <a className="logo" href="#top"><Logo /></a>
        <nav aria-label="Main">
          <ul className="nav">
            {NAV.map((n) => (
              <li key={n.href} className={n.label === 'Contact' ? 'nav-contact' : undefined}>
                <a className="toplink" href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <div ref={story} className="story">
          <section className="panel">
            <div className="inner">
              <motion.div
                className="copy"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease, delay: 0.15 }}
              >
                <p className="kicker">Engineering software · CAD customization · Technical services</p>
                <h1>VNV Consultants</h1>
                <p className="lead">We transform engineering workflows for EPCM, plant and infrastructure organisations.</p>
                <a className="btn" href="#contact">Talk to us</a>
              </motion.div>
            </div>
          </section>

          <section className="panel">
            <div className="inner">
              <Reveal className="copy">
                <h2>Engineers who code.</h2>
                <p>Our developers understand piping, supports, isometrics and document control. We understand the engineering problem as well as the code that solves it, so requirements are understood quickly and correctly.</p>
              </Reveal>
            </div>
          </section>

          <section className="panel">
            <div className="inner">
              <Reveal className="copy">
                <h2>Three layers, one partner.</h2>
                <ul className="layers">
                  {LAYERS.map((l) => (
                    <li key={l.name}>
                      <span className={`swatch ${l.swatch}`} aria-hidden="true" />
                      <div>
                        <h3>{l.name}</h3>
                        <p>{l.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>

          <section className="panel">
            <div className="inner">
              <Reveal className="copy">
                <h2>Built to your standards.</h2>
                <p>Our solutions follow your specifications, standards tables and project workflows, and our tools are already in use with EPC and engineering clients in Mumbai, Thane and Bengaluru.</p>
              </Reveal>
            </div>
          </section>

          <section className="panel end">
            <div className="inner">
              <Reveal className="copy">
                <h2>Less repetitive work. More accurate engineering.</h2>
                <p>Products, solutions and services that remove manual effort from engineering tasks.</p>
                <a className="btn" href="#work">See our work</a>
              </Reveal>
            </div>
          </section>
        </div>

        <div className="content">
          <About />
          <Services />
          <Platforms />
          <Work />
          <Enterprise />
          <Why />
          <Contact />
        </div>
      </main>

      <footer className="foot">
        <div className="inner">
          <span className="logo"><Logo className="on-dark" /></span>
          <span>Engineering software · CAD customization · Technical services</span>
          <span>UDYAM {contact.udyam} · GSTIN {contact.gstin}</span>
          <span>© {YEAR} VNV Consultants</span>
        </div>
      </footer>
    </MotionConfig>
  )
}
