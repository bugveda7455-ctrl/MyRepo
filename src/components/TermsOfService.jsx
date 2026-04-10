// src/components/TermsOfService.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FileText, AlertCircle, CheckCircle, Clock, Shield, Scale, Mail, MapPin, Calendar } from 'lucide-react';

const TermsOfService = () => {
  const { t, language } = useLanguage();

  const terms = [
    {
      title: t('acceptanceOfTerms'),
      content: t('acceptanceContent'),
      points: [
        t('acceptPoint1'),
        t('acceptPoint2'),
        t('acceptPoint3')
      ]
    },
    {
      title: t('useOfService'),
      content: t('useOfServiceContent'),
      points: [
        t('usePoint1'),
        t('usePoint2'),
        t('usePoint3'),
        t('usePoint4')
      ]
    },
    {
      title: t('userData'),
      content: t('userDataContent'),
      points: [
        t('userDataPoint1'),
        t('userDataPoint2'),
        t('userDataPoint3')
      ]
    },
    {
      title: t('billAccuracy'),
      content: t('billAccuracyContent'),
      points: [
        t('accuracyPoint1'),
        t('accuracyPoint2'),
        t('accuracyPoint3')
      ]
    },
    {
      title: t('limitationOfLiability'),
      content: t('limitationContent'),
      points: [
        t('liabilityPoint1'),
        t('liabilityPoint2'),
        t('liabilityPoint3')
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
          <Scale size={32} className="text-orange-600" />
        </motion.div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          {t('termsTitle')}
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto">
          {t('termsSubtitle')}
        </p>
      </div>

      {/* Effective Date Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-8"
      >
        <div className="flex items-start gap-3">
          <AlertCircle size={20} className="text-yellow-600 mt-0.5" />
          <div>
            <p className="text-sm text-yellow-800">
              <strong>{t('effectiveDate')}:</strong> {getFormattedDate()}
            </p>
            <p className="text-sm text-yellow-700 mt-1">
              {t('termsAgreement')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Terms Sections */}
      <div className="space-y-6">
        {terms.map((term, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <FileText size={24} className="text-orange-500" />
              <h2 className="text-lg sm:text-xl font-bold text-gray-800">{term.title}</h2>
            </div>
            <p className="text-sm sm:text-base text-gray-600 mb-3">{term.content}</p>
            <ul className="space-y-2">
              {term.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-500">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Governing Law Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-5 sm:p-6 bg-gray-50 rounded-2xl"
      >
        <div className="flex items-center gap-2 mb-3">
          <Scale size={20} className="text-orange-500" />
          <h3 className="font-bold text-lg">{t('governingLaw')}</h3>
        </div>
        <p className="text-sm text-gray-600">
          {t('governingLawContent')}
        </p>
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <Mail size={14} className="text-blue-500" />
            {t('questionsContact')}: <a href="mailto:legal@bijlianalyzer.com" className="text-orange-600 hover:underline">legal@bijlianalyzer.com</a>
          </p>
        </div>
      </motion.div>

      {/* Additional Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="bg-blue-50 rounded-xl p-3 text-center">
          <Shield size={20} className="text-blue-600 mx-auto mb-2" />
          <p className="text-xs font-semibold text-blue-800">
            {language === 'hi' ? 'सुरक्षित सेवा' : language === 'hinglish' ? 'Secure Service' : 'Secure Service'}
          </p>
          <p className="text-xs text-blue-600 mt-1">
            {language === 'hi' ? 'SSL एन्क्रिप्टेड' : language === 'hinglish' ? 'SSL Encrypted' : 'SSL Encrypted'}
          </p>
        </div>
        <div className="bg-green-50 rounded-xl p-3 text-center">
          <Clock size={20} className="text-green-600 mx-auto mb-2" />
          <p className="text-xs font-semibold text-green-800">
            {language === 'hi' ? '24x7 सहायता' : language === 'hinglish' ? '24x7 Support' : '24x7 Support'}
          </p>
          <p className="text-xs text-green-600 mt-1">
            {language === 'hi' ? 'हेल्पलाइन 1912' : language === 'hinglish' ? 'Helpline 1912' : 'Helpline 1912'}
          </p>
        </div>
        <div className="bg-purple-50 rounded-xl p-3 text-center">
          <MapPin size={20} className="text-purple-600 mx-auto mb-2" />
          <p className="text-xs font-semibold text-purple-800">
            {language === 'hi' ? 'पंजीकृत कार्यालय' : language === 'hinglish' ? 'Registered Office' : 'Registered Office'}
          </p>
          <p className="text-xs text-purple-600 mt-1">
            {language === 'hi' ? 'उत्तर प्रदेश, भारत' : language === 'hinglish' ? 'Uttar Pradesh, India' : 'Uttar Pradesh, India'}
          </p>
        </div>
      </motion.div>

      {/* Last Updated Note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-6 text-center"
      >
        <p className="text-xs text-gray-400">
          {language === 'hi' 
            ? 'ये शर्तें बिना पूर्व सूचना के कभी भी अद्यतन की जा सकती हैं।' 
            : language === 'hinglish'
            ? 'Ye sharten bina poorva soochana ke kabhi bhi update ki ja sakti hain.'
            : 'These terms may be updated at any time without prior notice.'}
        </p>
      </motion.div>
    </motion.div>
  );
};
 
export default TermsOfService; 