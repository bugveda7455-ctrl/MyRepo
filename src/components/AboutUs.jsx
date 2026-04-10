// src/components/AboutUs.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Zap, Users, TrendingUp, Leaf, Award, Heart, Target, Globe, Phone, Mail, MapPin, Clock } from 'lucide-react';

const AboutUs = () => {
  const { t, language } = useLanguage();

  const features = [
    {
      icon: <Zap size={28} />,
      title: t('easyAnalysis'),
      description: t('easyAnalysisDesc')
    },
    {
      icon: <TrendingUp size={28} />,
      title: t('saveMoney'),
      description: t('saveMoneyDesc')
    },
    {
      icon: <Leaf size={28} />,
      title: t('ecoFriendly'),
      description: t('ecoFriendlyDesc')
    },
    {
      icon: <Users size={28} />,
      title: t('communityDriven'),
      description: t('communityDrivenDesc')
    }
  ];

  const stats = [
    { value: "10k+", label: t('happyUsers') },
    { value: "50k+", label: t('billsAnalyzed') },
    { value: "₹2Cr+", label: t('moneySaved') },
    { value: "24/7", label: t('support247') }
  ];

  const team = [
    {
      role: t('founder'),
      description: "Leading the mission to help people understand their electricity bills"
    },
    {
      role: t('techLead'),
      description: "Building innovative solutions for energy analytics"
    },
    {
      role: t('customerSupport'),
      description: "Ensuring the best experience for our users"
    }
  ];

  // Hindi translations for team descriptions (since they're not in main translations)
  const getTeamDescription = (index) => {
    const descriptions = {
      en: [
        "Leading the mission to help people understand their electricity bills",
        "Building innovative solutions for energy analytics",
        "Ensuring the best experience for our users"
      ],
      hi: [
        "लोगों को उनके बिजली बिल समझने में मदद करने के मिशन का नेतृत्व करना",
        "ऊर्जा विश्लेषण के लिए नवीन समाधान बनाना",
        "हमारे उपयोगकर्ताओं के लिए सर्वोत्तम अनुभव सुनिश्चित करना"
      ],
      hinglish: [
        "Logo ko unke bijli bill samajhne mein madad karne ke mission ka netritva karna",
        "Energy analysis ke liye naye solutions banana",
        "Hamare users ke liye behtar anubhav sunishchit karna"
      ]
    };
    return descriptions[language][index];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24"
    >
      {/* Hero Section */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-3xl mb-4"
        >
          <Zap size={40} className="text-orange-600" />
        </motion.div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          {t('aboutTitle')}
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
          {t('aboutSubtitle')}
        </p>
      </div>

      {/* Mission Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 sm:p-8 mb-12 text-center"
      >
        <div className="max-w-3xl mx-auto">
          <Heart size={48} className="text-orange-500 mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">{t('ourMission')}</h2>
          <p className="text-gray-700 leading-relaxed">
            {t('missionText')}
          </p>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">{t('whyChooseUs')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="text-orange-500 mb-3 flex justify-center transform transition-transform hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, type: "spring" }}
            className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition"
          >
            <div className="text-2xl sm:text-3xl font-bold text-orange-600">{stat.value}</div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Team Section */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">{t('ourTeam')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                <Users size={32} className="text-orange-500" />
              </div>
              <h3 className="font-bold text-lg text-gray-800">{member.role}</h3>
              <p className="text-sm text-gray-500 mt-2">{getTeamDescription(index)}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Target size={28} className="text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Transparency</h3>
            <p className="text-sm text-gray-500">Clear and honest bill analysis</p>
          </div>
          <div className="text-center p-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Leaf size={28} className="text-green-600" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Sustainability</h3>
            <p className="text-sm text-gray-500">Promoting energy efficiency</p>
          </div>
          <div className="text-center p-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users size={28} className="text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Community First</h3>
            <p className="text-sm text-gray-500">User-centric approach</p>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 sm:p-8 text-center text-white"
      >
        <h2 className="text-xl sm:text-2xl font-bold mb-3">{t('haveQuestions')}</h2>
        <p className="text-sm sm:text-base opacity-90 mb-6">{t('hereToHelp')}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a 
            href="/contact"
            className="px-6 py-2 bg-white text-orange-600 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
          >
            {t('contact')}
          </a>
          <a 
            href="mailto:support@bijlianalyzer.com"
            className="px-6 py-2 bg-orange-700 text-white rounded-lg font-semibold hover:bg-orange-800 transition transform hover:scale-105"
          >
            support@bijlianalyzer.com
          </a>
        </div>
        <div className="mt-6 pt-4 border-t border-orange-400 text-sm opacity-75">
          <div className="flex flex-wrap justify-center gap-4">
            <span className="flex items-center gap-1"><Phone size={14} /> 1912</span>
            <span className="flex items-center gap-1"><Mail size={14} /> support@bijlianalyzer.com</span>
            <span className="flex items-center gap-1"><Clock size={14} /> 9 AM - 6 PM</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}; 

export default AboutUs;