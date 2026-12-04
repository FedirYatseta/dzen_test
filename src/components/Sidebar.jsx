import { navigationItems } from '../config/navigation.js'
import { NavLink } from 'react-router-dom'

const Sidebar = () => (
  <aside className="inventory__sidebar col-12 col-md-auto">
    <nav className="inventory__nav" aria-label="Основная навигация">
      {navigationItems.map(({ label, to }) => (
        <NavLink
          className={({ isActive }) =>
            `inventory__nav-link${isActive ? ' inventory__nav-link--active' : ''}`
          }
          to={to}
          key={to}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  </aside>
)

export default Sidebar
