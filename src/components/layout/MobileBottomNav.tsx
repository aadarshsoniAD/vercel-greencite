import React from 'react';
import { BarChart3, Camera, LineChart, UtensilsCrossed, Warehouse } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/nutrition-log', label: 'Log', icon: LineChart },
  { to: '/ingredients', label: 'Pantry', icon: Warehouse },
  { to: '/recipes', label: 'Recipes', icon: UtensilsCrossed },
  { to: '/ai-logger', label: 'AI Scan', icon: Camera },
  { to: '/weekly-progress', label: 'Insights', icon: BarChart3 },
];

export const MobileBottomNav: React.FC = () => {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant h-16 grid grid-cols-5"
    >
      {TABS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 transition-colors duration-state-change ${
              isActive ? 'text-light-primary font-bold' : 'text-light-on-surface-variant'
            }`
          }
        >
          <Icon size={20} strokeWidth={2} aria-hidden="true" />
          <span className="font-label text-label-sm">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
