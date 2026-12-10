/**
 * Standalone problem statements page, served at /problem-statements/.
 *
 * Statements come from data/problemStatements.js (HC, RT and BFSI series) and
 * are grouped under each hackathon track. A card shows only its ID and title;
 * "Read full statement" opens its own page (?id=HC-01) with the full README
 * (public/problem-statements/), ending with a button to the dataset folder.
 */
import { useEffect, useState } from 'react'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { statementFiles } from '../data/statementFiles'
import { contact, domains, problemStatements } from '../data/site'
import SectionHead from '../components/ui/SectionHead'
import { ArrowDown, ArrowRight } from '../components/ui/Icons'
import '../App.css'
import './ProblemStatements.css'

// Fetched READMEs are cached for the session
const briefCache = new Map()

function useBrief(file, enabled) {
  const [state, setState] = useState(() => ({ html: briefCache.get(file) ?? null, error: false }))

  useEffect(() => {
    if (!enabled || briefCache.has(file)) return
    let live = true
    fetch(`/problem-statements/${file}.md`)
      .then((r) => {
        if (!r.ok) throw new Error(r.status)
        return r.text()
      })
      .then((md) => {
        const html = DOMPurify.sanitize(marked.parse(md))
        briefCache.set(file, html)
        if (live) setState({ html, error: false })
      })
      .catch(() => live && setState({ html: null, error: true }))
    return () => {
      live = false
    }
  }, [file, enabled])

  return { html: state.html ?? briefCache.get(file) ?? null, error: state.error }
}

function StatementCard({ statement }) {
  return (
    <li className="ps-card">
      <span className="ps-card__id">{statement.id}</span>
      <h3 className="ps-card__title">{statement.title}</h3>
      <a className="ps-card__toggle" href={`/problem-statements/?id=${statement.id}`}>
        Read full statement
        <ArrowRight />
      </a>
    </li>
  )
}

// Full statement on its own page: /problem-statements/?id=HC-01
function StatementDetail({ statement }) {
  const files = statementFiles[statement.id]
  const { html, error } = useBrief(files?.file, !!files)

  const accent = domains.find((d) => d.name === statement.domain)?.accent
  return (
    <article className={`ps-detail${accent ? ` ps-detail--${accent}` : ''}`}>
      <a className="ps-detail__back" href="/problem-statements/">
        <ArrowRight className="ps-bar__back-icon" />
        All problem statements
      </a>
      <span className="ps-card__id">
        {statement.id} · {statement.domain}
      </span>
      {html ? (
        <div className="ps-md" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className="ps-md__status">{error ? 'Could not load the statement. Please try again.' : 'Loading…'}</p>
      )}
      {files?.zip ? (
        <a className="ps-download" href={files.zip} download>
          Download all datasets
          <ArrowDown />
        </a>
      ) : null}
    </article>
  )
}

export default function ProblemStatements() {
  const total = problemStatements.length
  const selectedId = new URLSearchParams(window.location.search).get('id')
  const selected = problemStatements.find((s) => s.id === selectedId)

  useEffect(() => {
    document.title = selected ? `${selected.id} ${selected.title} — ZENITH ’26` : 'Problem Statements — ZENITH ’26 | The AI Voyage'
    window.scrollTo(0, 0)
  }, [selected])

  return (
    <div className="app ps-page tone-dark">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="ps-bar">
        <div className="container ps-bar__inner">
          <a className="ps-bar__back" href="/#tracks">
            <ArrowRight className="ps-bar__back-icon" />
            Back to ZENITH ’26
          </a>
          <a className="ps-bar__brand" href="/" aria-label="ZENITH ’26 home">
            <img src="/assets/brand/zenith-wordmark.webp" alt="ZENITH ’26" width="2000" height="816" />
          </a>
        </div>
      </header>

      <main id="main" className="section ps-main">
        <div className="container">
          {selected ? (
            <StatementDetail statement={selected} />
          ) : (
            <>
          <SectionHead
            index="2K26"
            label="Hackathon briefs"
            id="ps-title"
            title={
              <>
                Problem <em>statements</em>
              </>
            }
            note={
              total
                ? `${total} statement${total === 1 ? '' : 's'} across ${domains.length} tracks. Pick one, form your team and build.`
                : 'The ’26 problem statements are published here ahead of kickoff. Check back soon.'
            }
            wide
          />

          <div className="ps-domains">
            {domains.map((domain) => {
              const items = problemStatements.filter((s) => s.domain === domain.name)
              return (
                <section
                  key={domain.name}
                  className={`ps-domain ps-domain--${domain.accent}`}
                  aria-labelledby={`ps-${domain.short}`}
                >
                  <div className="ps-domain__head">
                    <span className="ps-domain__index">{domain.index}</span>
                    <h2 className="ps-domain__name" id={`ps-${domain.short}`}>
                      {domain.name}
                    </h2>
                    <p className="ps-domain__desc">{domain.description}</p>
                  </div>

                  {items.length ? (
                    <ul className="ps-list">
                      {items.map((statement) => (
                        <StatementCard key={statement.id ?? statement.title} statement={statement} />
                      ))}
                    </ul>
                  ) : (
                    <div className="ps-empty">
                      <span>Releasing soon</span>
                    </div>
                  )}
                </section>
              )
            })}
          </div>

            </>
          )}

          <p className="ps-contact">
            Questions about a brief? Write to{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        </div>
      </main>
    </div>
  )
}
