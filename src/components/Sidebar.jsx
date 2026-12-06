import { NavLink } from 'react-router-dom'
import { navigationItems } from '../config/navigation.js'
import { useI18n } from '../contexts/locale'

const Sidebar = () => {
  const { t } = useI18n()

  return (
    <aside className="inventory__sidebar col-12 col-md-auto">
      <nav className="inventory__nav" aria-label={t('nav.label')}>
        {navigationItems.map(({ labelKey, to }) => (
          <NavLink
            className={({ isActive }) =>
              `inventory__nav-link${isActive ? ' inventory__nav-link--active' : ''}`
            }
            to={to}
            key={to}
          >
            {t(labelKey)}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
