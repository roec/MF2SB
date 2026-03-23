import { NavLink } from 'react-router-dom';
import { routes } from '../../routes/routes';

export const Sidebar = () => (
  <aside className="card h-fit lg:sticky lg:top-4">
    <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Modules</h2>
    <nav className="space-y-1">
      {routes.map((route) => (
        <NavLink
          key={route.path}
          to={route.path}
          className={({ isActive }) =>
            `block rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-enterprise-700 text-white' : 'text-slate-700 hover:bg-slate-100'}`
          }
        >
          {route.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);
