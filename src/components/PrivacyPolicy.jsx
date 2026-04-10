// src/components/PrivacyPolicy.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Shield, Eye, Database, Cookie, Mail, Lock, Users, Globe, Calendar, Clock, MapPin } from 'lucide-react';

const PrivacyPolicy = () => {
  const { t, language } = useLanguage();

  const sections = [
    {
      icon: <Shield size={24} />,
      title: t('informationWeCollect'),
      content: t('infoCollectContent'),
      points: [
        t('infoPoint1'),
        t('infoPoint2'),
        t('infoPoint3'),
        t('infoPoint4')
      ]
    },
    {
      icon: <Database size={24} />,
      title: t('howWeUseInfo'),
      content: t('howWeUseContent'),
      points: [
        t('usePoint1'),
        t('usePoint2'),
        t('usePoint3'),
        t('usePoint4'),
        t('usePoint5')
      ]
    },
    {
      icon: <Cookie size={24} />,
      title: t('cookiesAndTracking'),
      content: t('cookiesContent'),
      points: [
        t('cookiePoint1'),
        t('cookiePoint2'),
        t('cookiePoint3'),
        t('cookiePoint4')
      ]
    },
    {
      icon: <Lock size={24} />,
      title: t('dataSecurity'),
      content: t('dataSecurityContent'),
      points: [
        t('securityPoint1'),
        t('securityPoint2'),
        t('securityPoint3'),
        t('securityPoint4')
      ]
    },
    {
      icon: <Users size={24} />,
      title: t('dataSharing'),
      content: t('dataSharingContent'),
      points: [
        t('sharePoint1'),
        t('sharePoint2'),
        t('sharePoint3'),
        t('sharePoint4')
      ]
    },
    {
      icon: <Eye size={24} />,
      title: t('yourRights'),
      content: t('yourRightsContent'),
      points: [
        t('rightsPoint1'),
        t('rightsPoint2'),
        t('rightsPoint3'),
        t('rightsPoint4'),
        t('rightsPoint5')
      ]
    }
  ];

  // Format date in different languages
  const getFormattedDate = () => {
    const date = new Date();
    if (language === 'hi') {
      return date.toLocaleDateString('hi-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    } else if (language === 'hinglish') {
      return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24"
    >
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4"
        >
          <Shield size={32} className="text-orange-600" />
        </motion.div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          {t('privacyTitle')}
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto">
          {t('privacySubtitle')} {t('lastUpdated')}: {getFormattedDate()}
        </p>
      </div>

      {/* Contact for Privacy Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 sm:p-6 mb-8"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Mail size={24} className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">{t('privacyQuestions')}</p>
              <p className="font-semibold text-gray-800">{t('contactPrivacyTeam')}</p>
            </div>
          </div>
          <a 
            href="mailto:BugVeda7455.com"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm sm:text-base transform hover:scale-105"
          >
            BugVeda7455.com
          </a>
        </div>
      </motion.div>

      {/* Content Sections */}
      <div className="space-y-6">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="text-orange-500 transform transition-transform hover:scale-110">
                {section.icon}
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-800">{section.title}</h2>
            </div>
            <p className="text-sm sm:text-base text-gray-600 mb-3">{section.content}</p>
            <ul className="space-y-2">
              {section.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-500">
                  <span className="text-orange-500 mt-1">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8 p-5 sm:p-6 bg-gray-50 rounded-2xl"
      >
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
          <Mail size={18} className="text-orange-500" />
          {t('contactInformation')}
        </h3>
        <div className="space-y-2 text-sm text-gray-600">
          <p className="flex items-center gap-2">
            <Mail size={14} className="text-blue-500" />
            Email: <a href="mailto:BugVeda7455.com" className="text-orange-600 hover:underline">BugVeda7455.com</a>
          </p>
          <p className="flex items-center gap-2">
            <MapPin size={14} className="text-red-500" />
            {t('address')}: Bijli Bill Analyzer, Uttar Pradesh, India
          </p>
          <p className="flex items-center gap-2">
            <Clock size={14} className="text-green-500" />
            {t('responseTime')}: {t('responseTimeValue')}
          </p>
        </div>
      </motion.div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-200"
      >
        <div className="flex items-start gap-3">
          <Globe size={20} className="text-yellow-600 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-yellow-800">
              {language === 'hi' ? 'डेटा प्रोसेसिंग स्थान' : language === 'hinglish' ? 'Data Processing Location' : 'Data Processing Location'}
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              {language === 'hi' 
                ? 'आपका डेटा भारत में संसाधित और संग्रहीत किया जाता है।' 
                : language === 'hinglish'
                ? 'Aapka data India mein process aur store kiya jata hai.'
                : 'Your data is processed and stored in India.'}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
 
export default PrivacyPolicy;