export default function Header({ title, subtitle }) {
  return (
    <header className="top-header">
      <div className="header-left">
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      <div className="header-right">
        <div className="search-box">
          <span>🔍</span>
          <input type="text" placeholder="Search or type command..." />
        </div>
        <button type="button" className="icon-btn" aria-label="Notifications">
          🔔
        </button>
        <div className="user-profile">
          <img src="/profile.png" alt="Asim Shehzad" className="avatar-img" />
          <span>Asim Shehzad</span>
        </div>
      </div>
    </header>
  );
}
