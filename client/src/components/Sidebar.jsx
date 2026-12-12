export default function Sidebar({ activeView, onNavigate }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '▣' },
    { id: 'all-complaints', label: 'All Complaints', icon: '☰' },
    { id: 'report', label: 'Report Complaint', icon: '+' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">F</div>
        <div>
          <h1 className="sidebar-title">FixFlow</h1>
          <p className="sidebar-subtitle">College Maintenance</p>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-nav-item ${activeView === item.id ? 'active' : ''}`}
            aria-current={activeView === item.id ? 'page' : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar-nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-footer-text">Maintenance Team</p>
        <p className="sidebar-footer-sub">Facilities · Admin Block</p>
      </div>
    </aside>
  );
}
