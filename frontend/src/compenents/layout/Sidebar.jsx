import React from 'react';
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Settings,
  Plus,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { NavLink } from 'react-router-dom';

const navItems = [
  {
    name: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Applications',
    path: '/applications',
    icon: BriefcaseBusiness,
  },
  {
    name: 'Interviews',
    path: '/interviews',
    icon: CalendarDays,
  },
  {
    name: 'Analytics',
    path: '/analytics',
    icon: ChartNoAxesColumnIncreasing,
  },
];

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-5 py-6">
      {/* Logo */}
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <BriefcaseBusiness size={20} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            ApplyTrack
          </h1>

          <p className="text-xs text-slate-500">Career workspace</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-3">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon size={18} />

                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Quick Add */}
      <div className="mt-6">
        <NavLink
          to="/applications"
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />

          <span>Add Application</span>
        </NavLink>
      </div>

      {/* Bottom Navigation */}
      <div className="mt-auto border-t border-slate-200 pt-5">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              isActive
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-slate-600 hover:bg-slate-50'
            }`
          }
        >
          <Settings size={18} />

          <span>Settings</span>
        </NavLink>

        {/* User Profile */}
        <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
            JD
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              John Doe
            </p>

            <p className="truncate text-xs text-slate-500">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
