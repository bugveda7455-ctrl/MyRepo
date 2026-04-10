// src/components/Home/HomeScreen.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../Common/Button';
import HowItWorks from './HowItWorks';
import CommonReasons from './CommonReasons';
import WhatToDo from './WhatToDo';
import Disclaimer from '../Common/Disclainmer'; // Add this import

const HomeScreen = ({ onStart }) => {
  const { t } = useLanguage();
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center p-4 sm:p-6 max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto"
    >
      {/* Hero Card */}
      <div className="card w-full mb-6 text-center bg-gradient-to-br from-white to-gray-50">
        <div className="text-6xl sm:text-7xl mb-4 animate-bounce">⚡</div>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          {t('appTitle')}
        </h1>
        <p className="text-sm sm:text-base text-gray-500 mb-6 sm:mb-8 px-2">
          {t('heroTitle')}
        </p>
        <Button
          variant="primary"
          size="large"
          fullWidth
          onClick={onStart}
          icon="→"
        >
          {t('startAnalysis')}
        </Button>
      </div>
      
      {/* Add Disclaimer here - After hero card, before HowItWorks */}
      <Disclaimer />
      
      {/* Responsive Grid Layout for Info Sections */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="col-span-1">
          <HowItWorks />
        </div>
        <div className="col-span-1">
          <CommonReasons />
        </div>
        <div className="col-span-1">
          <WhatToDo />
        </div>
      </div>
    </motion.div>
  );
};

export default HomeScreen;