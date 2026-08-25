import { dashboardStats, recentApplications, recentMessages, earningsOverview } from '../data/mockData'
import './Dashboard.css'

const navItems = [
  { icon: '🏠', label: 'Dashboard', active: true },
  { icon: '👤', label: 'My Profile' },
  { icon: '💼', label: 'My Jobs' },
  { icon: '📄', label: 'Applications' },
  { icon: '💬', label: 'Messages' },
  { icon: '📁', label: 'Contracts' },
  { icon: '💳', label: 'Payments' },
  { icon: '⚙️', label: 'Settings' },
  { icon: '🚪', label: 'Logout' },
]

export default function Dashboard() {
  const max = Math.max(...earningsOverview)

  return (
    <div className="dashboard-page">
      <div className="dash-shell">
        <aside className="dash-sidebar">
          <div className="dash-logo">
            <img src="/assets/Logo-full.png.jpg" alt="AL Raheem Placements" className="dash-logo-img" />
          </div>
          <nav>
            {navItems.map(item => (
              <a key={item.label} className={item.active ? 'active' : ''}>
                <span>{item.icon}</span> {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="dash-main">
          <div className="dash-header">
            <h2>Dashboard</h2>
            <div className="dash-user">🔔 <div className="dash-avatar">A</div></div>
          </div>

          <div className="dash-stats">
            <div className="card stat-card">
              <span className="stat-label">Applications</span>
              <strong>{dashboardStats.applications}</strong>
            </div>
            <div className="card stat-card">
              <span className="stat-label">Interviews</span>
              <strong>{dashboardStats.interviews}</strong>
            </div>
            <div className="card stat-card">
              <span className="stat-label">Offers</span>
              <strong>{dashboardStats.offers}</strong>
            </div>
            <div className="card stat-card highlight">
              <span className="stat-label">Earnings</span>
              <strong>${dashboardStats.earnings.toLocaleString()}</strong>
            </div>
          </div>

          <div className="dash-columns">
            <div className="card dash-panel">
              <div className="panel-header">
                <h3>Recent Applications</h3>
                <span>View All Applications</span>
              </div>
              {recentApplications.map((a, i) => (
                <div key={i} className="app-row">
                  <div className="app-avatar">{a.avatar}</div>
                  <div className="app-info">
                    <strong>{a.role}</strong>
                    <p>{a.company}</p>
                  </div>
                  <span className={`status-pill ${a.status.replace(/\s/g, '-').toLowerCase()}`}>{a.status}</span>
                </div>
              ))}
            </div>

            <div className="card dash-panel">
              <div className="panel-header">
                <h3>Messages</h3>
                <span>View All Messages</span>
              </div>
              {recentMessages.map((m, i) => (
                <div key={i} className="msg-row">
                  <div className="app-avatar">{m.avatar}</div>
                  <div className="app-info">
                    <strong>{m.name}</strong>
                    <p>{m.message}</p>
                  </div>
                  <span className="msg-time">{m.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card dash-panel earnings-panel">
            <div className="panel-header">
              <h3>Earnings Overview</h3>
              <div>
                <span className="stat-label">Total Earnings</span>
                <strong className="earnings-total">${dashboardStats.earnings.toLocaleString()}</strong>
                <span className="earnings-sub">This Month</span>
              </div>
            </div>
            <div className="earnings-chart">
              {earningsOverview.map((v, i) => (
                <div key={i} className="bar" style={{ height: `${(v / max) * 100}%` }} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
