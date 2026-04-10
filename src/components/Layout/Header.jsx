// src/components/Layout/Header.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import LanguageToggle from './LanguageToggle';
import { Menu, X, HelpCircle, Home, BarChart3, History, LayoutDashboard, User } from 'lucide-react';

const Header = ({ onMenuClick, onHelpClick, activeScreen }) => {
  const { t } = useLanguage();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navItems = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'form', label: t('analysis'), icon: BarChart3 },
    { id: 'history', label: t('history'), icon: History },
    { id: 'profile', label: t('profile'), icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 sm:py-4">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => onMenuClick('home')}
          >
            <div className="text-2xl sm:text-3xl transition-transform group-hover:scale-110">⚡</div>
            <div>
              <h1 className="font-bold text-base sm:text-lg text-gray-800">{t('appTitle')}</h1>
              <p className="text-xs text-gray-500 hidden sm:block">{t('tagline')}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onMenuClick(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeScreen === item.id
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onHelpClick}
              className="p-2 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              title={t('support')}
            >
              <HelpCircle size={18} className="text-green-600" />
            </button>
            <LanguageToggle />
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 border-t border-gray-100"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onMenuClick(item.id);
                  setShowMobileMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeScreen === item.id
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  {item.label}
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;