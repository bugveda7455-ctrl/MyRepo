// src/components/Layout/Footer.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube, Heart } from 'lucide-react';

const Footer = () => {
  const { t, language } = useLanguage();

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const footerLinks = [
    {
      title: t('company'),
      links: [
        { name: t('about'), path: '/about' },
        { name: t('contact'), path: '/contact' },
        { name: t('careers'), path: '/careers' },
      ]
    },
    {
      title: t('support'),
      links: [
        { name: t('helpCenter'), path: '/help' },
        { name: t('faq'), path: '/faq' },
        { name: t('feedback'), path: '/feedback' },
      ]
    },
    {
      title: t('legal'),
      links: [
        { name: t('privacy'), path: '/privacy' },
        { name: t('terms'), path: '/terms' },
        { name: t('disclaimer'), path: '/disclaimer' },
      ]
    }
  ];

  const socialLinks = [
    { icon: <Facebook size={18} />, href: 'https://facebook.com', color: 'hover:bg-blue-600', name: 'Facebook' },
    { icon: <Twitter size={18} />, href: 'https://twitter.com', color: 'hover:bg-sky-500', name: 'Twitter' },
    { icon: <Linkedin size={18} />, href: 'https://linkedin.com', color: 'hover:bg-blue-700', name: 'LinkedIn' },
    { icon: <Youtube size={18} />, href: 'https://youtube.com', color: 'hover:bg-red-600', name: 'YouTube' },
  ];

  const getCopyrightText = () => {
    const year = new Date().getFullYear();
    return `© ${year} ${t('appTitle')}. ${t('allRightsReserved')}`;
  };

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => handleNavigation('/')}>
              <div className="text-3xl animate-pulse">⚡</div>
              <div>
                <h3 className="font-bold text-lg">{t('appTitle')}</h3>
                <p className="text-xs text-gray-400">{t('tagline')}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              {language === 'hi' 
                ? 'भारतीय परिवारों को उनके बिजली बिल समझने और बचत करने में सशक्त बनाना'
                : language === 'hinglish'
                ? 'Bharteey parivaron ko unke bijli bill samajhne aur bachat karne mein sashakt banana'
                : 'Empowering Indian households to understand and save on electricity bills'}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center ${social.color} transition-all duration-300 transform hover:scale-110`}
                  title={social.name}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((column, idx) => (
            <div key={idx}>
              <h4 className="font-semibold text-white mb-4">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <button
                      onClick={() => handleNavigation(link.path)}
                      className="text-sm text-gray-400 hover:text-orange-500 transition-colors duration-200"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-gray-400">
              <Phone size={16} className="text-orange-500 flex-shrink-0" />
              <span>1912 | 1800-180-1111</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-gray-400">
              <Mail size={16} className="text-orange-500 flex-shrink-0" />
              <a href="mailto:BugVeda7455@gmail.com" className="hover:text-orange-500 transition-colors">
                BugVeda7455@gmail.com
              </a>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-gray-400">
              <MapPin size={16} className="text-orange-500 flex-shrink-0" />
              <span>Uttar Pradesh, India</span>
            </div>
          </div>
        </div>

        {/* Copyright and Made with */}
        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <p className="text-xs text-gray-500">{getCopyrightText()}</p>
          <p className="text-xs text-gray-500 mt-2 flex items-center justify-center gap-1">
            {t('madeWith')} <Heart size={12} className="text-red-500 animate-pulse" /> {t('inIndia')}
          </p>
          <div className="flex justify-center gap-4 mt-3">
            <button onClick={() => handleNavigation('/privacy')} className="text-xs text-gray-500 hover:text-orange-500 transition-colors">
              {t('privacy')}
            </button>
            <span className="text-gray-600">|</span>
            <button onClick={() => handleNavigation('/terms')} className="text-xs text-gray-500 hover:text-orange-500 transition-colors">
              {t('terms')}
            </button>
            <span className="text-gray-600">|</span>
            <button onClick={() => handleNavigation('/disclaimer')} className="text-xs text-gray-500 hover:text-orange-500 transition-colors">
              {t('disclaimer')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;