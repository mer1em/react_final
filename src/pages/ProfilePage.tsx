import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  User,
  Crown,
  Bell,
  Shield,
  Globe,
  Palette,
  LogOut,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { toast } from 'sonner';

interface ProfileMenuItem {
  icon: React.ElementType;
  labelKey: string;
  onClick?: () => void;
  hasChevron?: boolean;
  rightElement?: React.ReactNode;
}

interface ProfileSection {
  titleKey: string;
  items: ProfileMenuItem[];
}

const ProfilePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ka' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
    toast.success(newLang === 'en' ? 'Language changed to English' : 'ენა შეიცვალა ქართულზე');
  };

  const sections: ProfileSection[] = [
    {
      titleKey: 'profile.account',
      items: [
        {
          icon: User,
          labelKey: 'profile.account',
          hasChevron: true,
          onClick: () => toast.info('Account settings'),
        },
        {
          icon: Crown,
          labelKey: 'profile.premiumPlan',
          hasChevron: true,
          onClick: () => toast.info('Premium plans'),
        },
      ],
    },
    {
      titleKey: 'profile.accountManagement',
      items: [
        {
          icon: Bell,
          labelKey: 'profile.notificationSettings',
          hasChevron: true,
          onClick: () => toast.info('Notification settings'),
        },
        {
          icon: Shield,
          labelKey: 'profile.privacySecurity',
          hasChevron: true,
          onClick: () => toast.info('Privacy settings'),
        },
        {
          icon: Globe,
          labelKey: 'profile.languageRegion',
          onClick: toggleLanguage,
          rightElement: (
            <span className="text-sm font-medium text-primary">
              {i18n.language === 'en' ? 'English' : 'ქართული'}
            </span>
          ),
        },
        {
          icon: Palette,
          labelKey: 'profile.appearance',
          onClick: toggleTheme,
          rightElement: (
            <div className="flex items-center gap-2">
              {theme === 'light' ? (
                <Sun className="w-4 h-4 text-warning" />
              ) : (
                <Moon className="w-4 h-4 text-primary" />
              )}
              <span className="text-sm text-muted-foreground">
                {theme === 'light' ? t('profile.lightMode') : t('profile.darkMode')}
              </span>
            </div>
          ),
        },
      ],
    },
    {
      titleKey: 'profile.other',
      items: [
        {
          icon: LogOut,
          labelKey: 'profile.logout',
          onClick: () => toast.info('Logout clicked'),
        },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="px-4 pt-6 pb-4">
        <h1 className="text-xl font-bold text-foreground">{t('profile.title')}</h1>
      </header>

      <main className="px-4 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-4 mb-6"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">MA</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Mariam Abramishvili</h2>
              <p className="text-sm text-muted-foreground">mariam@example.com</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {sections.map((section, sectionIndex) => (
            <motion.div key={sectionIndex} variants={itemVariants}>
              <h3 className="text-sm font-medium text-muted-foreground mb-2 px-1">
                {t(section.titleKey)}
              </h3>

              <div
                className="bg-card rounded-xl overflow-hidden"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                {section.items.map((item, itemIndex) => (
                  <motion.button
                    key={itemIndex}
                    whileTap={{ scale: 0.98 }}
                    onClick={item.onClick}
                    className={`w-full flex items-center justify-between px-4 py-3.5 hover:bg-secondary transition-colors ${
                      itemIndex !== section.items.length - 1
                        ? 'border-b border-border'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium text-foreground">
                        {t(item.labelKey)}
                      </span>
                    </div>

                    {item.rightElement ? (
                      item.rightElement
                    ) : item.hasChevron ? (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    ) : null}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          <span>{t('profile.version')}</span>
          <span> 1.0.0</span>
        </motion.p>
      </main>
    </div>
  );
};

export default ProfilePage;
