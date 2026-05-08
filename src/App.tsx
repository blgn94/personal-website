import { projects, links } from './data'

const ARROW = '↗'

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isMail = href.startsWith('mailto:')
  return (
    <a
      href={href}
      {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      className="text-[#ededed] no-underline hover:underline underline-offset-4 decoration-[#888]"
    >
      {children}
      {!isMail && <span className="text-[#888] ml-1">{ARROW}</span>}
    </a>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[11px] uppercase tracking-[0.18em] text-[#888] mb-6">
      {children}
    </h2>
  )
}

export default function App() {
  return (
    <main className="mx-auto max-w-[640px] px-6 py-24 sm:py-28">
      <header className="mb-16">
        <h1 className="text-[28px] sm:text-[30px] font-medium tracking-tight">
          Bilguun Tuvshindelger
        </h1>
        <p className="mt-1 text-[15px] text-[#888]">
          Software Engineer · Mongolia
        </p>
        <p className="mt-8 text-[15px] leading-relaxed text-[#ededed]">
          Software Developer | Building Scalable Products.
        </p>
      </header>

      <section className="mb-16">
        <SectionLabel>Projects</SectionLabel>
        <ul className="space-y-6">
          {projects.map((p) => (
            <li key={p.name}>
              <div className="text-[17px] text-[#ededed]">
                {p.url ? (
                  <ExternalLink href={p.url}>{p.name}</ExternalLink>
                ) : (
                  p.name
                )}
              </div>
              <div className="mt-1 text-[15px] leading-relaxed text-[#888]">
                {p.description}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionLabel>Elsewhere</SectionLabel>
        <ul className="space-y-3">
          {links.map((l) => (
            <li key={l.label} className="text-[15px]">
              <ExternalLink href={l.href}>{l.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
