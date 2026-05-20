import { type ReactNode, useMemo, useState } from 'react'
import './App.css'

type IconName =
  | 'home'
  | 'cube'
  | 'trophy'
  | 'compare'
  | 'chart'
  | 'code'
  | 'database'
  | 'sliders'
  | 'plug'
  | 'users'
  | 'key'
  | 'usage'
  | 'settings'
  | 'search'
  | 'sun'
  | 'refresh'
  | 'star'
  | 'trend'
  | 'people'
  | 'info'
  | 'chevron'
  | 'arrow'

type SizeBucket = 'All' | '< 3B' | '3B-7B' | '7B-13B' | '13B-34B' | '34B+'

type Model = {
  rank: number
  name: string
  maker: string
  params: number
  score: number
  delta: number
  latency: number
  icon: 'openai' | 'mistral' | 'meta' | 'gemini' | 'anthropic' | 'huggingface'
}

type NavItem = {
  label: string
  icon?: IconName
  expanded?: boolean
  indent?: boolean
  active?: boolean
  soft?: boolean
}

const navGroups: NavItem[][] = [
  [{ label: 'Home', icon: 'home' as IconName }],
  [
    { label: 'Models', icon: 'cube' as IconName, expanded: true },
    { label: 'Explore', indent: true },
    { label: 'Leaderboard', icon: 'trophy' as IconName, active: true },
    { label: 'Compare', icon: 'compare' as IconName },
  ],
  [
    { label: 'Benchmarks', icon: 'chart' as IconName, expanded: true },
    { label: 'Playground', icon: 'code' as IconName },
    { label: 'Datasets', icon: 'database' as IconName },
    { label: 'Fine-tuning', icon: 'sliders' as IconName },
    { label: 'Integrations', icon: 'plug' as IconName },
    { label: 'Organization', icon: 'users' as IconName },
  ],
  [
    { label: 'Get API Key', icon: 'key' as IconName, soft: true },
    { label: 'Usage', icon: 'usage' as IconName },
    { label: 'Settings', icon: 'settings' as IconName },
  ],
]

const buckets: SizeBucket[] = ['All', '< 3B', '3B-7B', '7B-13B', '13B-34B', '34B+']

const models: Model[] = [
  { rank: 1, name: 'Helios 3.5 Instruct', maker: 'Aurora AI', params: 6.8, score: 72.6, delta: 2.1, latency: 412, icon: 'openai' },
  { rank: 2, name: 'Lumos 2 7B Chat', maker: 'Lumo Labs', params: 7.1, score: 69.3, delta: 1.8, latency: 455, icon: 'gemini' },
  { rank: 3, name: 'NovaChat 7B v1.2', maker: 'NovaMind', params: 6.9, score: 66.7, delta: 1.2, latency: 502, icon: 'anthropic' },
  { rank: 4, name: 'OpenLLM 7B', maker: 'OpenLLM', params: 6.7, score: 64.1, delta: -0.6, latency: 612, icon: 'meta' },
  { rank: 5, name: 'Mistral 7B Instruct', maker: 'Mistral AI', params: 6.7, score: 62.8, delta: -0.9, latency: 580, icon: 'mistral' },
  { rank: 6, name: 'Alpaca 7B', maker: 'Stanford CRFM', params: 6.5, score: 59.4, delta: -1.3, latency: 731, icon: 'huggingface' },
  { rank: 7, name: 'Quanta 2.7B Mini', maker: 'Northstar', params: 2.7, score: 54.8, delta: 0.7, latency: 289, icon: 'gemini' },
  { rank: 8, name: 'Orion 13B Reason', maker: 'Orion Labs', params: 13.2, score: 76.1, delta: 1.4, latency: 824, icon: 'openai' },
]

const chartPoints = [
  [22, 83], [34, 78], [43, 72], [54, 68], [66, 60], [74, 58], [86, 50], [96, 45],
  [108, 39], [120, 36], [132, 31], [144, 28], [156, 24], [168, 22], [180, 20],
  [52, 92], [78, 88], [104, 82], [130, 76], [156, 70], [182, 66], [204, 62],
]

function Icon({ name }: { name: IconName }) {
  if (name === 'search') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.2 4.2" />
      </svg>
    )
  }

  const paths: Record<IconName, ReactNode> = {
    home: <><path d="M4 10.5 12 4l8 6.5V20H6v-6h12" /><path d="M9 20v-6h6v6" /></>,
    cube: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="M4 7.5 12 12l8-4.5" /><path d="M12 12v9" /></>,
    trophy: <><path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5.5A2.5 2.5 0 0 0 8 10" /><path d="M16 6h2.5A2.5 2.5 0 0 1 16 10" /><path d="M12 13v4" /><path d="M8.5 20h7" /></>,
    compare: <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="16" r="3" /><path d="M11 8h6l-2-2" /><path d="M13 16H7l2 2" /></>,
    chart: <><path d="M5 20V9" /><path d="M12 20V4" /><path d="M19 20v-7" /><rect x="3" y="9" width="4" height="11" rx="1" /><rect x="10" y="4" width="4" height="16" rx="1" /><rect x="17" y="13" width="4" height="7" rx="1" /></>,
    code: <><path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m14 5-4 14" /></>,
    database: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" /><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
    sliders: <><path d="M4 7h7" /><path d="M15 7h5" /><circle cx="13" cy="7" r="2" /><path d="M4 17h5" /><path d="M13 17h7" /><circle cx="11" cy="17" r="2" /></>,
    plug: <><path d="M8 8h8v5a4 4 0 0 1-8 0V8Z" /><path d="M10 4v4" /><path d="M14 4v4" /><path d="M12 17v3" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="17" cy="10" r="2.5" /><path d="M15.5 15.5A4.5 4.5 0 0 1 21 19" /></>,
    key: <><circle cx="8" cy="12" r="4" /><path d="M12 12h8" /><path d="M17 12v3" /><path d="M20 12v2" /></>,
    usage: <><path d="M5 20v-6" /><path d="M12 20V8" /><path d="M19 20V4" /><path d="M3 20h18" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M12 3v3" /><path d="M12 18v3" /><path d="m4.2 7.5 2.6 1.5" /><path d="m17.2 15 2.6 1.5" /><path d="m19.8 7.5-2.6 1.5" /><path d="m6.8 15-2.6 1.5" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3" /><path d="M12 19v3" /><path d="M2 12h3" /><path d="M19 12h3" /><path d="m4.9 4.9 2.1 2.1" /><path d="m17 17 2.1 2.1" /><path d="m19.1 4.9-2.1 2.1" /><path d="m7 17-2.1 2.1" /></>,
    refresh: <><path d="M20 12a8 8 0 0 1-13.7 5.6" /><path d="M4 12A8 8 0 0 1 17.7 6.4" /><path d="M18 3v4h-4" /><path d="M6 21v-4h4" /></>,
    star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
    trend: <><path d="M4 16 9 11l4 3 7-8" /><path d="M15 6h5v5" /></>,
    people: <><circle cx="8" cy="9" r="3" /><circle cx="17" cy="9" r="3" /><path d="M2.5 20a5.5 5.5 0 0 1 11 0" /><path d="M12.5 20a5.5 5.5 0 0 1 9 0" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8h.01" /></>,
    chevron: <path d="m9 6 6 6-6 6" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    search: <></>,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 42 42">
        <path d="m21 3 15 8.7v17.6L21 38 6 29.3V11.7L21 3Z" />
        <path d="m21 9 9.8 5.7v11.5L21 32l-9.8-5.8V14.7L21 9Z" />
        <path d="m21 3v12.8" />
        <path d="M6 11.7 21 20.4l15-8.7" />
        <path d="M21 20.4v17.3" />
        <path d="m11.2 14.7 9.8 5.7 9.8-5.7" />
      </svg>
    </div>
  )
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <BrandMark />
        <div>
          <div className="brand-title">DANIELOZA</div>
          <div className="brand-subtitle">AI Hub</div>
        </div>
      </div>

      <nav className="nav" aria-label="Primary">
        {navGroups.map((group, groupIndex) => (
          <div className="nav-group" key={groupIndex}>
            {group.map((item) => (
              <button
                className={[
                  'nav-item',
                  item.active ? 'active' : '',
                  item.indent ? 'indent' : '',
                  item.soft ? 'soft' : '',
                ].join(' ')}
                key={item.label}
                type="button"
              >
                {'icon' in item && item.icon ? <Icon name={item.icon} /> : <span className="nav-rail" />}
                <span>{item.label}</span>
                {'expanded' in item && item.expanded ? <span className="nav-caret">⌄</span> : null}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="plan-card">
        <div className="plan-icon">
          <Icon name="star" />
        </div>
        <div className="plan-title">Pro Plan</div>
        <div className="plan-price">$49 / month</div>
        <button type="button">Manage Plan</button>
      </div>
    </aside>
  )
}

function Topbar() {
  return (
    <header className="topbar">
      <div className="search-box">
        <Icon name="search" />
        <span>Search models, benchmarks, or docs...</span>
        <kbd>⌘ K</kbd>
      </div>
      <div className="top-links">
        <a>Docs</a>
        <a>API</a>
        <a>Community</a>
      </div>
      <div className="divider" />
      <button className="icon-button" type="button" aria-label="Theme">
        <Icon name="sun" />
      </button>
      <button className="profile" type="button" aria-label="Profile">
        <span className="avatar" />
        <span className="profile-chevron">⌄</span>
      </button>
    </header>
  )
}

function HeroIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 330 190">
        <defs>
          <linearGradient id="cubeSide" x1="0" x2="1">
            <stop stopColor="#8e6cf7" />
            <stop offset="1" stopColor="#cbb8ff" />
          </linearGradient>
          <linearGradient id="cubeTop" x1="0" x2="1">
            <stop stopColor="#f4edff" />
            <stop offset="1" stopColor="#9c7cff" />
          </linearGradient>
          <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="16" stdDeviation="13" floodColor="#9b7cf0" floodOpacity=".27" />
          </filter>
        </defs>
        <g className="network" stroke="#f3c463" strokeWidth="1.4" fill="none" opacity=".65">
          <path d="M34 92 72 66 112 83 151 52 194 66 230 36" />
          <path d="M42 126 74 112 102 129 142 113 176 134 215 110 260 124" />
          <path d="M70 66v46M112 83l-10 46M151 52l-9 61M194 66l-18 68M230 36l30 88" />
          {[34,72,112,151,194,230,42,74,102,142,176,215,260].map((x, i) => (
            <circle key={i} cx={x} cy={[92,66,83,52,66,36,126,112,129,113,134,110,124][i]} r="3.5" fill="#ffd16d" />
          ))}
        </g>
        <g filter="url(#softShadow)">
          <path d="M141 127 218 83l70 40-78 45-69-41Z" fill="#f4ecff" />
          <path d="M159 120 218 86l52 30-60 35-51-31Z" fill="#fff9ed" />
          <path d="M183 101 219 81l36 20-36 22-36-22Z" fill="url(#cubeTop)" />
          <path d="M183 101v42l36 21v-41l-36-22Z" fill="#a889ff" />
          <path d="M255 101v42l-36 21v-41l36-22Z" fill="url(#cubeSide)" />
          <path d="M183 101 219 123l36-22" stroke="#fff" strokeWidth="1.3" fill="none" opacity=".7" />
          <path d="M219 81v42" stroke="#fff" strokeWidth="1.3" opacity=".7" />
        </g>
      </svg>
    </div>
  )
}

function ModelLogo({ icon }: { icon: Model['icon'] }) {
  return (
    <div className={`model-logo ${icon}`}>
      {icon === 'openai' && (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 4.2c2.2-1.2 5.1-.5 6.4 1.7.7 1.1.9 2.3.7 3.5 2.2.5 3.9 2.4 3.9 4.8 0 1.4-.6 2.7-1.5 3.6 1 1.9.6 4.4-1.3 5.8-1.1.8-2.4 1.1-3.7.9-1 2-3.1 3.3-5.4 2.9-1.3-.2-2.5-.9-3.3-1.8-2.1.7-4.5-.1-5.7-2.1-.7-1.1-.9-2.4-.6-3.6-2.1-.7-3.6-2.6-3.6-4.9 0-1.4.6-2.6 1.5-3.6-1-2-.5-4.5 1.4-5.8 1.1-.8 2.5-1 3.7-.7C9.5 3 11.6 1.8 13.8 2.2c.9.1 1.6.5 2.2 1Z" />
          <path d="M11.2 8.7 20.8 14v10.8" />
          <path d="m21.9 9.7-9.8 5.6-7.6-4.4" />
          <path d="M25.4 17.6 16 12.1 6.6 17.4" />
          <path d="M20.8 23.9 11.2 18V7.2" />
          <path d="m10.1 22.3 9.8-5.7 7.5 4.3" />
        </svg>
      )}
      {icon === 'gemini' && (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3.5c1.3 6 4.5 9.2 12.5 12.5C20.5 19.3 17.3 22.5 16 28.5 14.7 22.5 11.5 19.3 3.5 16 11.5 12.7 14.7 9.5 16 3.5Z" />
          <path d="M22.8 3.8c.5 2.4 1.8 3.7 5 5-3.2 1.3-4.5 2.6-5 5-.5-2.4-1.8-3.7-5-5 3.2-1.3 4.5-2.6 5-5Z" />
        </svg>
      )}
      {icon === 'anthropic' && (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M8.6 25.5 16 6.5l7.4 19h-4.1l-1.3-3.7h-7.9l-1.3 3.7H8.6Z" />
          <path d="m11.2 18.7 3.1-8.6 3.1 8.6h-6.2Z" />
        </svg>
      )}
      {icon === 'meta' && (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5.2 21.2c.7-5.3 3.2-11.3 7.1-11.3 2.7 0 4.3 3 5.8 5.4 1.7 2.8 3 5.4 5.2 5.4 1.9 0 3.1-2.1 3.3-4.1.2-2.3-.8-4.8-3-4.8-2.7 0-4.9 4.2-6.4 6.8-1.8 3.1-3.4 5.4-6.2 5.4-3 0-5.2-2.2-5.8-2.8Z" />
        </svg>
      )}
      {icon === 'mistral' && (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M6 7h5v5H6V7Zm5 5h5v5h-5v-5Zm5-5h5v5h-5V7Zm5 5h5v5h-5v-5ZM6 17h5v5H6v-5Zm10 0h5v5h-5v-5Zm5 5h5v5h-5v-5Zm-10 0h5v5h-5v-5Z" />
        </svg>
      )}
      {icon === 'huggingface' && (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="11" />
          <circle cx="12" cy="14" r="1.7" />
          <circle cx="20" cy="14" r="1.7" />
          <path d="M11.5 19.1c1.1 1.6 2.6 2.4 4.5 2.4s3.4-.8 4.5-2.4" />
          <path d="M7.8 9.6 4.9 7.2M24.2 9.6l2.9-2.4" />
        </svg>
      )}
    </div>
  )
}

function latencyClass(latency: number) {
  if (latency <= 470) return 'fast'
  if (latency <= 650) return 'medium'
  return 'slow'
}

function badgeForRank(rank: number) {
  if (rank === 1) return 'Gold'
  if (rank === 2) return 'Silver'
  if (rank === 3) return 'Bronze'
  return ''
}

function Medal({ rank }: { rank: number }) {
  if (rank > 3) return <span className="plain-rank">{rank}</span>
  return (
    <span className={`medal medal-${rank}`}>
      <span>{rank}</span>
    </span>
  )
}

function Leaderboard() {
  const [activeBucket, setActiveBucket] = useState<SizeBucket>('3B-7B')

  const visibleModels = useMemo(() => {
    if (activeBucket === 'All') return models.slice(0, 6)
    if (activeBucket === '< 3B') return models.filter((model) => model.params < 3)
    if (activeBucket === '3B-7B') return models.filter((model) => model.params >= 3 && model.params <= 7.1).slice(0, 6)
    if (activeBucket === '7B-13B') return models.filter((model) => model.params > 7 && model.params <= 13.5)
    if (activeBucket === '13B-34B') return models.filter((model) => model.params > 13 && model.params <= 34)
    return models.filter((model) => model.params > 34)
  }, [activeBucket])

  return (
    <>
      <section className="filter-panel">
        <div className="panel-title">Filter by Model Size (Parameters)</div>
        <div className="filter-row">
          <div className="bucket-group">
            {buckets.map((bucket) => (
              <button
                className={`bucket ${activeBucket === bucket ? 'selected' : ''}`}
                key={bucket}
                type="button"
                onClick={() => setActiveBucket(bucket)}
              >
                {activeBucket === bucket ? <span className="check">✓</span> : null}
                {bucket}
              </button>
            ))}
          </div>
          <button className="reset-button" type="button" onClick={() => setActiveBucket('All')}>
            <Icon name="refresh" />
            Reset Filters
          </button>
        </div>
      </section>

      <section className="table-panel">
        <table>
          <colgroup>
            <col className="col-rank" />
            <col className="col-model" />
            <col className="col-params" />
            <col className="col-score" />
            <col className="col-latency" />
            <col className="col-badge" />
          </colgroup>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Model</th>
              <th>Params</th>
              <th>
                Benchmark Score <Icon name="info" />
                <span>(Nexus Composite)</span>
              </th>
              <th>
                Latency <span className="sort">↓</span>
                <span>(P95, ms)</span>
              </th>
              <th>Top 3 Badge</th>
            </tr>
          </thead>
          <tbody>
            {visibleModels.length > 0 ? (
              visibleModels.map((model) => {
                const badge = badgeForRank(model.rank)
                const speed = latencyClass(model.latency)
                return (
                  <tr className={model.rank === 1 ? 'winner-row' : ''} key={model.name}>
                    <td className="rank-cell"><Medal rank={model.rank} /></td>
                    <td>
                      <div className="model-cell">
                        <ModelLogo icon={model.icon} />
                        <div>
                          <div className="model-name">{model.name}</div>
                          <div className="model-maker">by {model.maker}</div>
                        </div>
                      </div>
                    </td>
                    <td className="params-cell">{model.params.toFixed(1)}B</td>
                    <td>
                      <div className="score-cell">
                        <div className="score-line">
                          <strong>{model.score.toFixed(1)}</strong>
                          <span className={model.delta > 0 ? 'up' : 'down'}>
                            {model.delta > 0 ? '▲' : '▼'} {Math.abs(model.delta).toFixed(1)}
                          </span>
                        </div>
                        <div className="score-bar">
                          <span style={{ width: `${model.score}%` }} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="latency-value">{model.latency}</span>
                      <span className={`speed-chip ${speed}`}>{speed[0].toUpperCase() + speed.slice(1)}</span>
                    </td>
                    <td>
                      {badge ? (
                        <span className={`badge ${badge.toLowerCase()}`}>
                          <Icon name="star" />
                          {badge}
                        </span>
                      ) : (
                        <span className="dash">—</span>
                      )}
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan={6} className="empty-cell">No models found in this parameter range.</td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="table-footer">
          <span>Showing 1–{visibleModels.length || 0} of 18 models in {activeBucket} range</span>
          <span>Updated May 15, 2024, 10:30 AM UTC <Icon name="refresh" /></span>
          <div className="pagination">
            <button type="button" disabled>‹</button>
            <button type="button" className="current">1</button>
            <button type="button">2</button>
            <button type="button">3</button>
            <button type="button">›</button>
          </div>
        </div>
      </section>
    </>
  )
}

function StatCard({ icon, value, label, tone }: { icon: IconName; value: string; label: string; tone: string }) {
  return (
    <div className={`stat-card ${tone}`}>
      <div className="stat-icon"><Icon name={icon} /></div>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  )
}

function SizeChart() {
  return (
    <div className="chart-card">
      <h3>Score vs. Model Size <Icon name="info" /></h3>
      <div className="plot">
        <svg viewBox="0 0 250 205" aria-label="Score vs Model Size chart">
          <g className="grid">
            {[28, 70, 112, 154].map((x) => <path key={x} d={`M${x} 14v156`} />)}
            {[14, 53, 92, 131, 170].map((y) => <path key={y} d={`M28 ${y}h202`} />)}
          </g>
          <path className="trend-line" d="M28 142 C56 139 68 118 88 103 C112 84 128 76 148 64 C174 49 200 45 230 43" />
          {chartPoints.map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r={2.5 + (index % 3) * 0.5} />
          ))}
          <g className="axis-labels">
            <text x="8" y="18">100</text>
            <text x="14" y="96">50</text>
            <text x="20" y="172">0</text>
            <text x="24" y="190">0.1B</text>
            <text x="72" y="190">1B</text>
            <text x="118" y="190">10B</text>
            <text x="172" y="190">100B</text>
            <text x="222" y="190">1T</text>
          </g>
        </svg>
        <div className="y-label">Nexus Composite Score</div>
        <div className="x-label">Parameters (Billions)</div>
      </div>
      <div className="legend">
        <span><i /> Models</span>
        <span><b /> Trend</span>
      </div>
    </div>
  )
}

function RightRail() {
  return (
    <aside className="right-rail">
      <section className="glance-card">
        <h3>At a Glance</h3>
        <div className="stat-grid">
          <StatCard icon="cube" value="211" label="Models" tone="purple" />
          <StatCard icon="trophy" value="18" label="Benchmarks" tone="gold" />
          <StatCard icon="trend" value="97.2" label="Top Score" tone="green" />
          <StatCard icon="people" value="23" label="Contributors" tone="violet" />
        </div>
      </section>

      <section className="benchmark-card">
        <h3>Benchmark <span>Nexus Composite <Icon name="info" /></span></h3>
        <p>Unified score across reasoning, knowledge, coding, math and safety.</p>
        <a>View benchmark details <Icon name="arrow" /></a>
      </section>

      <SizeChart />

      <section className="submit-card">
        <div className="submit-icon"><Icon name="star" /></div>
        <div>
          <h3>Is your model missing?</h3>
          <p>Submit your model to be included in the leaderboard.</p>
        </div>
        <button type="button">Submit Model <Icon name="chevron" /></button>
      </section>
    </aside>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="workspace">
        <Topbar />
        <div className="content-grid">
          <section className="main-column">
            <div className="hero-section">
              <div className="hero-copy">
                <div className="meta-row">
                  <span>WHAT'S NEW</span>
                  <time>May 15, 2024</time>
                </div>
                <h1>Leaderboard: Filter by Model Size</h1>
                <p>Compare AI models within similar parameter ranges to find the best fit for your use case.</p>
                <p>Fairer comparisons. Smarter decisions.</p>
              </div>
              <HeroIllustration />
            </div>
            <Leaderboard />
          </section>
          <RightRail />
        </div>
      </main>
    </div>
  )
}

export default App
