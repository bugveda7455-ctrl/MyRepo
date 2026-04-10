// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import HomeScreen from './components/Home/HomeScreen';
import BillForm from './components/Form/BillForm';
import ResultScreen from './components/Results/ResultScreen';
import HistoryScreen from './components/History/HistoryScreen';
import DashboardScreen from './components/Dashboard/DashboardScreen';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import { useBill } from './context/BillContext';
import { useLanguage } from './context/LanguageContext';
import { HelplineModal } from './components/HelplineModal';

// Main App Content
const AppContent = () => {
  const [currentPage, setCurrentPage] = useState(() => {
    // Get initial page from URL
    const path = window.location.pathname;
    if (path === '/about') return 'about';
    if (path === '/contact') return 'contact';
    if (path === '/privacy') return 'privacy';
    if (path === '/terms') return 'terms';
    if (path === '/disclaimer') return 'disclaimer';
    if (path === '/help') return 'help';
    if (path === '/faq') return 'faq';
    if (path === '/feedback') return 'feedback';
    if (path === '/careers') return 'careers';
    return 'home';
  });
  
  const [currentAnalysisData, setCurrentAnalysisData] = useState(null);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const { setCurrentAnalysis } = useBill();
  const { t } = useLanguage();

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/about') setCurrentPage('about');
      else if (path === '/contact') setCurrentPage('contact');
      else if (path === '/privacy') setCurrentPage('privacy');
      else if (path === '/terms') setCurrentPage('terms');
      else if (path === '/disclaimer') setCurrentPage('disclaimer');
      else if (path === '/help') setCurrentPage('help');
      else if (path === '/faq') setCurrentPage('faq');
      else if (path === '/feedback') setCurrentPage('feedback');
      else if (path === '/careers') setCurrentPage('careers');
      else setCurrentPage('home');
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleStart = () => {
    setCurrentPage('form');
    window.history.pushState({}, '', '/form');
  };

  const handleAnalysisComplete = (result) => {
    console.log('Analysis complete:', result);
    setCurrentAnalysisData(result);
    setCurrentAnalysis(result);
    setCurrentPage('result');
    window.history.pushState({}, '', '/result');
  };

  const handleReset = () => {
    setCurrentPage('home');
    setCurrentAnalysisData(null);
    setCurrentAnalysis(null);
    window.history.pushState({}, '', '/');
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    let path = '/';
    switch(page) {
      case 'about': path = '/about'; break;
      case 'contact': path = '/contact'; break;
      case 'privacy': path = '/privacy'; break;
      case 'terms': path = '/terms'; break;
      case 'disclaimer': path = '/disclaimer'; break;
      case 'help': path = '/help'; break;
      case 'faq': path = '/faq'; break;
      case 'feedback': path = '/feedback'; break;
      case 'careers': path = '/careers'; break;
      case 'form': path = '/form'; break;
      case 'result': path = '/result'; break;
      case 'history': path = '/history'; break;
      case 'dashboard': path = '/dashboard'; break;
      case 'profile': path = '/profile'; break;
      default: path = '/';
    }
    window.history.pushState({}, '', path);
  };

  // Render content based on current page
  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomeScreen onStart={handleStart} />;
      case 'form':
        return <BillForm onAnalysisComplete={handleAnalysisComplete} />;
      case 'result':
        return currentAnalysisData && <ResultScreen analysis={currentAnalysisData} onReset={handleReset} />;
      case 'history':
        return <HistoryScreen />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsOfService />;
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <ContactUs />;
      case 'profile':
        return (
          <div className="max-w-md mx-auto p-4">
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">👤</div>
              <h3 className="font-bold text-xl mb-2">{t('profile')}</h3>
              <p className="text-gray-500 mb-4">Manage your account settings</p>
              <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg">
                Edit Profile
              </button>
            </div>
          </div>
        );
      default:
        return <HomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '12px',
          },
        }}
      />

      <Header 
        onMenuClick={navigateTo} 
        onHelpClick={() => setShowHelpModal(true)}
        activeScreen={currentPage}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <HelplineModal isOpen={showHelpModal} onClose={() => setShowHelpModal(false)} />
    </div>
  );
};

function App() {
  return <AppContent />;
}

export default App;