import { NavLink } from 'react-router-dom';
import LanguageBars from './LanguageBars';
import { profile, sidebarInfo, navLinks } from '../data/content';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <img className="avatar" src="/profile.jpg" alt={profile.name} />
      <h1 className="sidebar-name">{profile.name}</h1>
      <p className="sidebar-tagline">{profile.tagline}</p>

      <div className="sidebar-info">
        {sidebarInfo.map((item) => (
          <div className="info-row" key={item.label}>
            <span className="info-label">{item.label}</span>
            {item.href ? (
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.value}
              </a>
            ) : (
              <span className="info-value">{item.value}</span>
            )}
          </div>
        ))}
      </div>

      <LanguageBars />

      <nav className="side-nav">
        {navLinks.map((link) => (
          <NavLink key={link.href} to={link.href} end={link.href === '/'}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
