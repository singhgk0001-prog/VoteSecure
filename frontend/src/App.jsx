import { useMemo, useState } from 'react'
import './App.css'

const initialPolls = [
  { id: 1, title: 'Student Council President', group: 'STUDENT COUNCIL', ends: 'Closes today at 6:00 PM', votes: 284, total: 420, options: ['Aarav Mehta', 'Zoya Khan', 'Rohan Das'], color: 'violet' },
  { id: 2, title: 'Campus Sustainability Initiative', group: 'CAMPUS LIFE', ends: 'Closes Dec 18, 2026', votes: 156, total: 310, options: ['Solar panels on campus', 'More recycling stations', 'Bike-first campus'], color: 'green' },
]

const icons = { overview: '▦', polls: '◉', history: '◷', results: '▥', help: '?' }

function App() {
  const [polls, setPolls] = useState(initialPolls)
  const [activeNav, setActiveNav] = useState('Overview')
  const [selectedPoll, setSelectedPoll] = useState(null)
  const [choice, setChoice] = useState('')
  const [toast, setToast] = useState('')
  const [role, setRole] = useState('Voter')
  const votedCount = useMemo(() => initialPolls.length - polls.length, [polls.length])

  const castVote = () => {
    if (!choice) return
    setPolls((current) => current.filter((poll) => poll.id !== selectedPoll.id))
    setSelectedPoll(null)
    setChoice('')
    setToast('Your vote has been recorded. Your choice stays private.')
    window.setTimeout(() => setToast(''), 3600)
  }

  const navItems = [
    { label: 'Overview', icon: icons.overview },
    { label: 'Available polls', icon: icons.polls, count: polls.length },
    { label: 'Voting history', icon: icons.history },
    { label: 'Results', icon: icons.results },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" onClick={() => setActiveNav('Overview')}>
          <span className="brand-mark"><span /></span><span>vote<span className="brand-light">secure</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch"><span className="school-icon">N</span><span><b>Northbridge University</b><small>Student elections</small></span><span className="chevron">⌄</span></button>
        <div className="side-label">MENU</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map((item) => <button key={item.label} className={`nav-item ${activeNav === item.label ? 'selected' : ''}`} onClick={() => setActiveNav(item.label)}><span className="nav-icon">{item.icon}</span><span>{item.label}</span>{item.count > 0 && <span className="nav-count">{item.count}</span>}</button>)}
        </nav>
        <div className="side-label tools-label">SUPPORT</div>
        <button className={`nav-item ${activeNav === 'Help center' ? 'selected' : ''}`} onClick={() => setActiveNav('Help center')}><span className="nav-icon">{icons.help}</span><span>Help center</span><span className="external">↗</span></button>
        <div className="sidebar-bottom">
          <div className="privacy-card"><div className="privacy-icon">◇</div><b>Your voice is private</b><p>Your identity is never linked to your ballot.</p><a href="#privacy">Learn about privacy <span>→</span></a></div>
          <button className="profile"><span className="avatar">JM</span><span className="profile-text"><b>Jordan Miller</b><small>jordan.m@northbridge.edu</small></span><span className="more">···</span></button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="breadcrumbs"><span>Northbridge University</span><b>/</b><strong>{activeNav}</strong></div><div className="top-actions"><label className="role-switch"><span>View as</span><select value={role} onChange={(event) => setRole(event.target.value)} aria-label="View role"><option>Voter</option><option>Admin</option></select></label><button className="icon-button" aria-label="Notifications">♧<i /></button><span className="top-avatar">JM</span></div></header>

        <div className="content">
          <section className="welcome-row"><div><div className="eyebrow"><span className="live-dot" /> YOUR VOTER DASHBOARD</div><h1>Good morning, Jordan <span className="wave">✳</span></h1><p className="welcome-copy">Your voice helps shape the future of Northbridge.</p></div><button className="outline-button" onClick={() => setActiveNav('Voting history')}><span>◷</span> Voting history</button></section>

          <section className="stats-grid" aria-label="Voting summary">
            <article className="stat-card"><div className="stat-top"><span className="stat-icon purple">◉</span><span className="stat-trend">THIS SEMESTER</span></div><div className="stat-value">{3 + votedCount}<span className="stat-denom"> / 5</span></div><div className="stat-label">Polls participated</div><div className="mini-progress"><span style={{ width: `${Math.min(100, (3 + votedCount) / 5 * 100)}%` }} /></div></article>
            <article className="stat-card"><div className="stat-top"><span className="stat-icon mint">✓</span><span className="status-pill">In good standing</span></div><div className="stat-value word-value">Verified</div><div className="stat-label">Voter status</div><div className="stat-foot"><span className="check-tiny">✓</span> Approved on Sep 12, 2026</div></article>
            <article className="stat-card"><div className="stat-top"><span className="stat-icon amber">◷</span><span className="stat-trend">ACTION NEEDED</span></div><div className="stat-value">{polls.length.toString().padStart(2, '0')}</div><div className="stat-label">Polls awaiting your vote</div><div className="stat-foot"><span className="amber-dot" /> {polls.length ? 'Next deadline is today' : 'You’re all caught up'}</div></article>
          </section>

          <section className="poll-section"><div className="section-heading"><div><div className="eyebrow">MAKE YOUR VOICE COUNT</div><h2>Polls for you <span className="section-count">{polls.length}</span></h2></div><button className="text-button" onClick={() => setActiveNav('Available polls')}>View all polls <span>→</span></button></div>
            {polls.length ? <div className="poll-grid">{polls.map((poll) => <article className="poll-card" key={poll.id}><div className="poll-card-top"><span className={`poll-symbol ${poll.color}`}>{poll.color === 'violet' ? '✳' : '♧'}</span><span className="open-tag"><i /> OPEN</span><button className="card-more" aria-label="Poll options">···</button></div><div className="poll-category">{poll.group}</div><h3>{poll.title}</h3><p className="poll-description">{poll.id === 1 ? 'Choose who will represent your voice and priorities in the coming academic year.' : 'Help decide which initiative should receive funding in the spring semester.'}</p><div className="poll-meta"><span>◷ &nbsp;{poll.ends}</span><span>♙ &nbsp;{poll.votes} voted</span></div><div className="poll-progress"><span style={{ width: `${poll.votes / poll.total * 100}%` }} /></div><button className="vote-button" onClick={() => setSelectedPoll(poll)}>Cast your vote <span>→</span></button></article>)}</div> : <div className="empty-state"><span>✓</span><h3>You’re all caught up</h3><p>There are no open polls waiting for your vote.</p></div>}
          </section>

          <section className="bottom-grid"><article className="activity-card"><div className="bottom-heading"><div><div className="eyebrow">YOUR ACTIVITY</div><h2>Recent activity</h2></div><button className="subtle-link" onClick={() => setActiveNav('Voting history')}>View history →</button></div><div className="activity-row"><span className="activity-check">✓</span><div className="activity-main"><b>Campus housing priorities</b><span>Vote successfully submitted</span></div><time>Dec 08, 2026</time><span className="recorded">RECORDED</span></div><div className="activity-row"><span className="activity-check">✓</span><div className="activity-main"><b>Fall semester class representative</b><span>Vote successfully submitted</span></div><time>Nov 21, 2026</time><span className="recorded">RECORDED</span></div></article>
            <article className="privacy-note"><div className="privacy-note-icon">⌑</div><div><div className="eyebrow">BUILT FOR TRUST</div><h3>Your vote is yours alone.</h3><p>We record that you participated, but your selection is stored separately and can never be traced back to you.</p><a href="#privacy">How we protect your privacy <span>→</span></a></div></article></section>
          <footer><span>© 2026 VoteSecure</span><span><i /> All systems operational</span><a href="#privacy">Privacy &amp; security</a><a href="#support">Need help?</a></footer>
        </div>
      </main>

      {selectedPoll && <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setSelectedPoll(null)}><section className="vote-modal" role="dialog" aria-modal="true" aria-labelledby="vote-title"><button className="modal-close" onClick={() => setSelectedPoll(null)} aria-label="Close">×</button><div className="eyebrow">{selectedPoll.group} · OPEN</div><h2 id="vote-title">{selectedPoll.title}</h2><p className="modal-copy">Select one option. Your choice is anonymous and cannot be changed after submission.</p><div className="choice-list">{selectedPoll.options.map((option) => <label key={option} className={`choice-option ${choice === option ? 'chosen' : ''}`}><input type="radio" name="vote-choice" value={option} checked={choice === option} onChange={() => setChoice(option)} /><span className="radio-custom" /><span>{option}</span></label>)}</div><div className="modal-privacy"><span>◇</span> Your identity is kept separate from your ballot.</div><button className="vote-button modal-submit" disabled={!choice} onClick={castVote}>Confirm my vote <span>→</span></button><button className="cancel-button" onClick={() => setSelectedPoll(null)}>Cancel</button></section></div>}
      {toast && <div className="toast"><span>✓</span>{toast}</div>}
    </div>
  )
}

export default App
