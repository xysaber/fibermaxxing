import { Fragment, useEffect, useState, type MouseEventHandler, type ReactNode } from 'react'
import type { SeoSection } from '../content/seoPages'

export type SeoArticleSection = SeoSection

type Props = {
  id?: string
  sections: SeoArticleSection[]
  /** Insert a return-to-calculator CTA after this many sections (1-based). */
  showContents?: boolean
  ctaAfter?: number
  ctaHref?: string
  ctaLabel?: string
  onCtaClick?: MouseEventHandler<HTMLAnchorElement>
  /** Rendered in the main column after the sections (FAQ, sources). */
  after?: ReactNode
  /** Extra "On this page" links for blocks passed in `after`. */
  extraToc?: { href: string; label: string }[]
  /** Rendered in the sidebar under the contents (e.g. email signup). */
  asideExtra?: ReactNode
}

/** [label](/slug) or [label](/) in a paragraph becomes an in-site anchor. Plain paragraphs stay text. */
function renderParagraph(text: string): ReactNode {
  const re = /\[([^\]\n]+)\]\((\/(?:[a-z0-9]+(?:-[a-z0-9]+)*)?)\)/g
  const nodes: ReactNode[] = []
  let last = 0
  let i = 0
  for (const match of text.matchAll(re)) {
    const index = match.index ?? 0
    if (index > last) {
      nodes.push(<Fragment key={`t${i}`}>{text.slice(last, index)}</Fragment>)
    }
    const label = match[1]
    const href = match[2]
    if (label && href) {
      nodes.push(
        <a key={`a${i}`} href={href}>
          {label}
        </a>,
      )
    }
    last = index + match[0].length
    i += 1
  }
  if (i === 0) return text
  if (last < text.length) nodes.push(<Fragment key={`t${i}`}>{text.slice(last)}</Fragment>)
  return nodes
}

/** Section table: same look as the page's data table, sized for the article column. */
function SectionTable({ table }: { table: NonNullable<SeoArticleSection['table']> }) {
  return (
    <div className="seo-portion-table data-table-v2 data-table-v2--wrap seo-section-table">
      <div className="seo-portion-table-wrap data-table-scroll">
        <table>
          <caption>{table.caption}</caption>
          <thead>
            <tr>
              {table.columns.map((c, i) => (
                <th key={c} scope="col" className={i > 0 ? 'col-num' : undefined}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) =>
                  i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i} className="col-num">{cell}</td>,
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** Long-form SEO body for guide pages — keeps the hero short, content crawlable. */
export function SeoArticle({
  id = 'guide-article',
  sections,
  showContents = false,
  ctaAfter = 2,
  ctaHref = '#calculator',
  ctaLabel = 'Estimate your bowl in the calculator',
  onCtaClick,
  after,
  extraToc = [],
  asideExtra,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!showContents) return
    const updateActive = () => {
      let current = 0
      sections.forEach((_, i) => {
        const heading = document.getElementById(`${id}-section-${i + 1}`)
        if (heading && heading.getBoundingClientRect().top <= 160) current = i
      })
      setActiveIndex(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [id, sections, showContents])

  if (!sections.length) return null

  const insertAt = Math.min(Math.max(ctaAfter, 1), sections.length) - 1

  return (
    <section className={`seo-article${showContents ? ' seo-article-with-contents' : ''}`} id={id} aria-label="Guide">
      {showContents ? (
        <aside className="seo-article-sidebar">
          <nav className="seo-contents" aria-label="On this page">
            <p className="seo-contents-label">On this page</p>
            <ol>
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${id}-section-${i + 1}`} aria-current={activeIndex === i ? 'location' : undefined}>
                    <span className="seo-contents-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s.heading}</span>
                  </a>
                </li>
              ))}
              {extraToc.map((t) => (
                <li key={t.href}>
                  <a href={t.href}>
                    <span>{t.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {asideExtra}
        </aside>
      ) : null}
      <div className="seo-article-inner">
        {sections.map((s, i) => (
          <div key={s.heading} className="seo-article-unit">
            <article className="seo-article-block">
              <h2 id={showContents ? `${id}-section-${i + 1}` : undefined}>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 56)}>{renderParagraph(p)}</p>
              ))}
              {s.table ? <SectionTable table={s.table} /> : null}
            </article>
            {i === insertAt ? (
              <p className="seo-article-cta">
                <a className="hero-method-link" href={ctaHref} onClick={onCtaClick}>
                  {ctaLabel}
                </a>
              </p>
            ) : null}
          </div>
        ))}
        {after}
      </div>
    </section>
  )
}
