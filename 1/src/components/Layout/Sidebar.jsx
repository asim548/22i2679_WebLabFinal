import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Analytics', icon: '📊' },
  { to: '/products', label: 'Products', icon: '📦' },
  { to: '/add-product', label: 'Add Product', icon: '➕' },
  { to: '/ecommerce', label: 'E-commerce', icon: '🛒' },
  { to: '/logistics', label: 'Logistics', icon: '🚚' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">⚡</span>
        <span className="logo-text">TailAdmin</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
