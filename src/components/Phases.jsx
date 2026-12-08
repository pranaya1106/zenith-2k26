/**
 * "How it works": one registration, two phases, then the AI screening policy.
 * Copy lives in `phases` (data/site.js), taken verbatim from the organisers' doc.
 *
 * Layout, top to bottom: a numbered three-step row, the two phases as butted
 * halves (charcoal and indigo, like the hero's date/location band), then the
 * screening policy as a two-column spread with the rules as a ruled list.
 */
import { links, phases } from '../data/site'
import SectionHead from './ui/SectionHead'
import { ArrowUpRight, Check, Cross } from './ui/Icons'
import './Phases.css'

function Points({ items }) {
  return (
    <ul className="ph-points">
      {items.map((text) => (
        <li key={text}>
          <Check className="ph-points__mark" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Phases() {
  const { phase1, phase2, policy } = phases

  return (
    <section className="section phases tone-dark" id="how-it-works" aria-labelledby="phases-title">
      <div className="container section__inner">
        <SectionHead
          index="05"
          label="How it works"
          id="phases-title"
          title={
            <>
              One registration. <em>Two phases.</em>
            </>
          }
          note={phases.note}
          wide
        />

        {/* Three steps: big numerals, hairline dividers, no rail or dots */}
        <ol className="ph-steps" data-reveal>
          {phases.steps.map((step, i) => (
            <li key={step.title}>
              <span className="ph-steps__n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>

        {/* The two phases, butted together as one band */}
        <div className="ph-grid" data-reveal>
          <article className="ph-card ph-card--one" aria-labelledby="ph-one-title">
            <p className="ph-tag">{phase1.tag}</p>
            <h3 className="ph-title" id="ph-one-title">
              {phase1.title}
            </h3>
            <Points items={phase1.points} />
          </article>

          <article className="ph-card ph-card--two" aria-labelledby="ph-two-title">
            <p className="ph-tag">{phase2.tag}</p>
            <h3 className="ph-title" id="ph-two-title">
              {phase2.title}
            </h3>
            <p className="ph-price">{phase2.price}</p>
            <Points items={phase2.points} />
            <p className="ph-invite">{phase2.invite}</p>
            <Points items={phase2.invitePoints} />
          </article>
        </div>

        <p className="ph-tagline" data-reveal>
          {phases.tagline}
        </p>

        {/* AI screening policy */}
        <div className="ph-policy" data-reveal>
          <header className="ph-policy__head">
            <p className="ph-tag">{policy.tag}</p>
            <h3 className="ph-policy__title">
              {policy.title[0]}
              <br />
              <em>{policy.title[1]}</em>
            </h3>
            <p className="ph-policy__sub">{policy.sub}</p>
          </header>

          <div className="ph-policy__body">
            <p className="ph-tag">{policy.blockTag}</p>
            <h4 className="ph-policy__block-title">{policy.blockTitle}</h4>
            <p className="ph-policy__intro">{policy.intro}</p>

            <ul className="ph-rules">
              {policy.rules.map((rule) => (
                <li key={rule.label} className={rule.ok ? 'is-ok' : 'is-no'}>
                  <span className="ph-rules__mark">
                    {rule.ok ? <Check /> : <Cross />}
                    <span className="sr-only">{rule.ok ? 'Yes' : 'No'}</span>
                  </span>
                  <p>
                    <strong>{rule.label}</strong> {rule.copy}
                  </p>
                </li>
              ))}
            </ul>

            <aside className="ph-strict">
              <p className="ph-strict__title">{policy.strictTitle}</p>
              <p>{policy.strictCopy}</p>
            </aside>

            <p className="ph-closing">{policy.closing}</p>
          </div>
        </div>

        {/* Team ID & status lookup */}
        <div className="ph-check" data-reveal>
          <div className="ph-check__copy">
            <p className="ph-tag">SHORTLIST • TEAM STATUS</p>
            <h3 className="ph-check__title">
              CHECK YOUR TEAM ID &amp; <em>STATUS.</em>
            </h3>
            <p className="ph-check__sub">
              Registered already? Look up your team ID and see where your submission stands after
              the Phase 1 evaluation.
            </p>
          </div>

          <div className="ph-check__cta">
            <a
              className="btn btn--primary"
              href={links.teamStatus}
              target="_blank"
              rel="noopener noreferrer"
            >
              Check team status
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
