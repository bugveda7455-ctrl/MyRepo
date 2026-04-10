import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();
  
  const languages = [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'hinglish', label: 'हिंग्लिश', name: 'Hinglish' },
    { code: 'hi', label: 'हिंदी', name: 'Hindi' },
  ];
  
  return (
    <div className="bg-white rounded-full shadow-sm flex p-1">
      {languages.map((lang) => (
        <motion.button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200
            ${language === lang.code 
              ? 'bg-orange-500 text-white shadow-md' 
              : 'text-gray-600 hover:bg-gray-100'
            }`}
          whileTap={{ scale: 0.95 }}
        >
          {lang.label}
        </motion.button>
      ))}
    </div>
  );
};

export default LanguageToggle;