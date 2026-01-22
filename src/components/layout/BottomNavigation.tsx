import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Bookmark, Clock, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: Home, labelKey: 'common.home' },
  { path: '/saved', icon: Bookmark, labelKey: 'common.saved' },
  { path: '/schedule', icon: Clock, labelKey: 'common.schedule' },
  { path: '/profile', icon: User, labelKey: 'common.profile' },
];

const BottomNavigation: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();

  return (
    <nav className="bottom-nav z-50">
      <div className="flex items-center justify-around py-2 px-4 max-w-lg mx-auto">
        {navItems.map(({ path, icon: Icon, labelKey }) => {
          const isActive = location.pathname === path;
          return (
            <NavLink
              key={path}
              to={path}
              className="flex flex-col items-center gap-1 py-2 px-3 relative"
            >
              <div className="relative">
                {isActive && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute -inset-2 bg-primary/10 rounded-xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon
                  className={`w-6 h-6 transition-colors duration-200 relative z-10 ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                />
              </div>
              <span
                className={`text-xs font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {t(labelKey)}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
