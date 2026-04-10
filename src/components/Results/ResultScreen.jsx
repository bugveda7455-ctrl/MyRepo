// src/components/Results/ResultScreen.jsx
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useBill } from '../../context/BillContext';
import StatsCard from './StatsCard';
import InsightsCard from './InsightsCard';
import UsageChart from './UsageChart';
import ActionButtons from './ActionButtons';
import Button from '../Common/Button';
import toast from 'react-hot-toast';
import { ChevronDown, ChevronUp, TrendingUp, Award, Leaf } from 'lucide-react';

const ResultScreen = ({ analysis, onReset }) => {
  const { t } = useLanguage();
  const { saveBill, billHistory } = useBill();
  const [showDetailedInsights, setShowDetailedInsights] = useState(false);
  const [currentMonth] = useState(new Date().getMonth() + 1);
  const [isSaved, setIsSaved] = useState(false);
  const saveInProgress = useRef(false);

  if (!analysis) {
    return (
      <div className="max-w-md mx-auto p-4">
        <div className="card text-center">
          <p className="text-red-600">{t('errorNoData')}</p>
          <Button onClick={onReset} variant="primary" className="mt-4">
            {t('analyzeAnother')}
          </Button>
        </div>
      </div>
    );
  }

  // Check if bill already exists in history
  const checkIfBillExists = () => {
    return billHistory.some(bill => 
      bill.timestamp === analysis.timestamp && 
      bill.units === analysis.units &&
      bill.actualBill === analysis.actualBill
    );
  };

  const handleSave = async () => {
    // Prevent multiple saves
    if (saveInProgress.current || isSaved) {
      toast.info('Bill already saved or saving in progress');
      return;
    }
    
    // Check if already exists
    if (checkIfBillExists()) {
      toast.info('This bill is already in your history');
      setIsSaved(true);
      return;
    }
    
    saveInProgress.current = true;
    
    try {
      await saveBill(analysis);
      setIsSaved(true);
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save bill');
    } finally {
      saveInProgress.current = false;
    }
  };
  
  const isHigher = analysis.difference > 0;
  const savingsAmount = analysis.difference > 0 ? analysis.difference : Math.abs(analysis.difference);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-md mx-auto p-4 pb-24"
    >
      {/* Smart Message Card */}
      <motion.div
        variants={itemVariants}
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className={`rounded-2xl p-5 mb-5 shadow-lg ${
          isHigher 
            ? 'bg-gradient-to-r from-red-50 to-red-100 border-l-8 border-red-500' 
            : 'bg-gradient-to-r from-green-50 to-green-100 border-l-8 border-green-500'
        }`}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="font-bold text-lg mb-1">
              {isHigher ? t('billHigher') : t('billCorrect')}
            </p>
            {isHigher && (
              <p className="text-sm text-gray-600 mt-1">
                {t('youCouldSave')} ₹{savingsAmount} {t('byOptimizingUsage')}
              </p>
            )}
            {!isHigher && analysis.difference < -50 && (
              <p className="text-sm text-green-600 mt-1">
                🎉 {t('greatJob')}! {t('youAreSaving')} ₹{Math.abs(analysis.difference)} {t('comparedToAverage')}
              </p>
            )}
          </div>
          <div className="text-4xl">
            {isHigher ? '⚠️' : '✅'}
          </div>
        </div>
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <StatsCard analysis={analysis} />
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <InsightsCard analysis={analysis} />
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <UsageChart units={analysis.units} />
      </motion.div>
      
      {/* Action Buttons - Save button will show "Saved" after saving */}
      <motion.div variants={itemVariants}>
        <ActionButtons 
          onSave={handleSave} 
          analysis={analysis} 
          isSaved={isSaved}
          isDuplicate={checkIfBillExists()}
        />
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <Button
          variant="primary"
          size="large"
          fullWidth
          onClick={onReset}
          className="mt-4 shadow-lg"
          icon="🔄"
        >
          {t('analyzeAnother')}
        </Button>
      </motion.div>
      
      <motion.div variants={itemVariants} className="text-center mt-6">
        <p className="text-xs text-gray-400">
          ⚡ {t('footerNote')}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default ResultScreen;