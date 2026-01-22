import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const LanguageToggle: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ka' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage}
      className="lang-toggle flex items-center gap-1.5"
    >
      <Globe className="w-4 h-4" />
      <span className="uppercase font-semibold">{i18n.language === 'en' ? 'ქარ' : 'ENG'}</span>
    </motion.button>
  );
};

export default LanguageToggle;
