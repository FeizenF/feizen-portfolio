import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'

const USER = 'FeizenF'
const PROFILE = `https://github.com/${USER}`
const ENDPOINT = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`

/**
 * Groups ascending days into Sunday-to-Saturday columns for the grid.
 */
function toWeeks(days) {
  if (!days.length) return []

  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  const cells = [...Array(lead).fill(null), ...days]
  const weeks = []

  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7))
  }

  return weeks
}

export default function Contributions() {
  const [data, setData] = useState({ state: 'loading', total: 0, weeks: [] })

  useEffect(() => {
    const controller = new AbortController()

    fetch(ENDPOINT, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then((payload) => {
        setData({
          state: 'ready',
          total: payload.total?.lastYear ?? 0,
          weeks: toWeeks(payload.contributions ?? []),
        })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setData({ state: 'error', total: 0, weeks: [] })
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <section id="contributions" className="section contributions">
      <div className="section-inner page-pad">
        <header className="section-head">
          <div className="section-marker">
            <span className="label section-index">03</span>
            <span className="label">CONTRIBUTIONS / GITHUB</span>
            <span className="section-rule" aria-hidden="true" />
            <span className="label section-file">@{USER}</span>
          </div>
        </header>

        <div className="contrib-head">
          <Reveal as="h2" className="section-title contrib-title">
            COMMITS
            <br />
            <em>IN PUBLIC.</em>
          </Reveal>

          <Reveal className="contrib-summary" delay={90}>
            <span className="contrib-count">
              {data.state === 'ready' ? data.total : '...'}
            </span>
            <span className="label">CONTRIBUTIONS / LAST 12 MONTHS</span>
            <a
              className="contrib-link"
              href={PROFILE}
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB PROFILE
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal className="contrib-panel" delay={140}>
          <div className="contrib-panel-head">
            <span className="label">ACTIVITY / SUNDAY TO SATURDAY</span>
            <span className="label">
              {data.state === 'ready'
                ? 'LIVE'
                : data.state === 'error'
                  ? 'GRAPH UNAVAILABLE'
                  : 'SYNCING'}
            </span>
          </div>

          {data.state === 'ready' ? (
            <div
              className="contrib-grid"
              role="img"
              aria-label={`${data.total} GitHub contributions in the last 12 months`}
              style={{
                gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))`,
                gridTemplateRows: 'repeat(7, minmax(0, 1fr))',
              }}
            >
              {data.weeks.flat().map((day, index) =>
                day ? (
                  <span
                    key={day.date}
                    className="contrib-cell"
                    data-level={day.level}
                    title={`${day.date}: ${day.count} contribution${
                      day.count === 1 ? '' : 's'
                    }`}
                  />
                ) : (
                  <span
                    key={`empty-${index}`}
                    className="contrib-cell contrib-cell--empty"
                  />
                )
              )}
            </div>
          ) : (
            <p className="contrib-fallback">
              {data.state === 'error'
                ? 'The graph could not be loaded. Open the profile to see the full activity.'
                : 'Loading activity from GitHub.'}
            </p>
          )}

          <div className="contrib-foot">
            <span className="label">SOURCE / GITHUB CONTRIBUTIONS</span>
            <span className="contrib-legend" aria-hidden="true">
              <span className="label">LESS</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className="contrib-cell"
                  data-level={level}
                />
              ))}
              <span className="label">MORE</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
