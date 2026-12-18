import Reveal from './Reveal'
import {
  about, contact, enterprise, furtherExperience, platforms, products, reasons, services,
  type Project,
} from '../content'

function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <Reveal className="sec-head">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  )
}

export function About() {
  return (
    <section className="sec" id="about" aria-labelledby="about-h">
      <div className="inner">
        <div className="about">
          <Reveal>
            <h2 id="about-h" className="eyebrow">Who we are</h2>
            <p className="statement">{about.statement}</p>
          </Reveal>
          <Reveal className="about-copy" delay={0.1}>
            {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </Reveal>
        </div>
        <Reveal className="facts">
          {about.facts.map((f) => (
            <div key={f.value} className="fact">
              <span className="fact-v">{f.value}</span>
              <span className="fact-l">{f.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section className="sec" id="services" aria-label="What we offer">
      <div className="inner">
        <SectionHead title="What we offer" intro="Software, engineering work and people: one partner across the full engineering workflow." />
        <ul className="rows">
          {services.map((s) => (
            <li key={s.name}>
              <Reveal className="row">
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Platforms() {
  return (
    <section className="sec dark" id="platforms" aria-label="Platforms we work on">
      <div className="inner">
        <SectionHead title="Platforms we work on" />
        <dl className="plat">
          {platforms.map((p) => (
            <Reveal key={p.group} className="plat-row">
              <dt>{p.group}</dt>
              <dd>{p.items}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Case({ p }: { p: Project }) {
  return (
    <article className={p.shots ? 'case has-shots' : 'case'}>
      <Reveal className="case-text">
        <div className="case-title">
          <p className="tags">{p.tags}</p>
          <h3>{p.name}</h3>
        </div>
        <div className="case-body">
          <p>{p.text}</p>
          {p.note && <p className="note"><strong>Use case.</strong> {p.note}</p>}
          <p className="meta">{p.meta}</p>
        </div>
      </Reveal>
      {p.shots && (
        <Reveal className="shots" delay={0.1}>
          {p.shots.map((s) => (
            <figure key={s.caption}>
              <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </Reveal>
      )}
    </article>
  )
}

export function Work() {
  return (
    <section className="sec" id="work" aria-label="Products and case studies">
      <div className="inner">
        <SectionHead title="Products & case studies" intro="Engineering tools built for EPC and plant engineering teams, from proof of concept to in-house product." />
        <div className="cases">
          {products.map((p) => <Case key={p.name} p={p} />)}
        </div>
      </div>
    </section>
  )
}

export function Enterprise() {
  return (
    <section className="sec tint" id="enterprise" aria-label="Enterprise, data and AI solutions">
      <div className="inner">
        <SectionHead title="Enterprise, data & AI solutions" intro="Selected enterprise solutions our team has designed and delivered for energy, engineering and oil & gas organisations." />
        <ul className="ent">
          {enterprise.map((e) => (
            <li key={e.name}>
              <Reveal className="ent-row">
                <div>
                  <p className="tags">{e.tags}</p>
                  <h3>{e.name}</h3>
                </div>
                <div>
                  <p>{e.text}</p>
                  {e.note && <p className="outcome">{e.note}</p>}
                  <p className="meta">Sector · {e.meta}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="further">
          <h3>Further experience</h3>
          <ul>
            {furtherExperience.map((f) => (
              <li key={f.name}><strong>{f.name}.</strong> {f.text}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section className="sec" id="why" aria-label="Why VNV Consultants">
      <div className="inner">
        <SectionHead title="Why VNV Consultants" />
        <ul className="why">
          {reasons.map((r) => (
            <li key={r.name}>
              <Reveal>
                <h3>{r.name}</h3>
                <p>{r.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="sec contact" id="contact" aria-label="Contact us">
      <div className="inner">
        <Reveal className="contact-grid">
          <div>
            <h2>Let's talk about your workflow.</h2>
            <p>Tell us about the engineering task that slows your team down. We'll come back with a clear, practical plan.</p>
            <a className="btn" href={`mailto:${contact.email}`}>Email us</a>
          </div>
          <dl className="details">
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={contact.phoneHref}>{contact.phone}</a></dd></div>
            <div><dt>Address</dt><dd>{contact.address}</dd></div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
