import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, TrendingUp, TrendingDown, Leaf, Target, Zap, Award, DollarSign } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getSeasonalAdvice, getEnergyScore, getCommunityComparison } from '../../services/seasonalData';

const SeasonalInsights = ({ units, currentMonth, connectionType, area = 'urban', actualBill = 0 }) => {
  const { t, language } = useLanguage();
  
  // Pass language to service functions
  const seasonalAdvice = getSeasonalAdvice(units, currentMonth, language);
  const energyScore = getEnergyScore(units, seasonalAdvice, language, connectionType);
  const communityComparison = getCommunityComparison(units, language, area, connectionType);
  
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    if (score >= 40) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };
  
  const getScoreGradient = (score) => {
    if (score >= 80) return 'from-green-400 to-green-600';
    if (score >= 60) return 'from-yellow-400 to-yellow-600';
    if (score >= 40) return 'from-orange-400 to-orange-600';
    return 'from-red-400 to-red-600';
  };
  
  const getStatusBackground = (status) => {
    switch(status) {
      case 'excellent': return 'bg-green-50 border border-green-200';
      case 'good': return 'bg-green-50';
      case 'average': return 'bg-blue-50';
      case 'high': return 'bg-yellow-50';
      case 'very_high': return 'bg-red-50';
      default: return 'bg-gray-50';
    }
  };
  
  // Calculate monthly savings potential
  const monthlySavings = seasonalAdvice.potentialSavings;
  const yearlySavings = monthlySavings * 12;
  
  // Get area label based on language
  const getAreaLabel = () => {
    if (language === 'hi') {
      return area === 'urban' ? 'शहरी' : area === 'rural' ? 'ग्रामीण' : 'अर्ध-शहरी';
    } else if (language === 'hinglish') {
      return area === 'urban' ? 'shehri' : area === 'rural' ? 'grameen' : 'ardh-shehri';
    }
    return area === 'urban' ? 'Urban' : area === 'rural' ? 'Rural' : 'Semi-Urban';
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 mt-3"
    >
      {/* Seasonal Card */}
      <div className="card bg-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Thermometer size={20} className="text-orange-500" />
            {t('seasonalAnalysis')}
          </h3>
          <span className="text-3xl">{seasonalAdvice.seasonIcon}</span>
        </div>
        
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-4 mb-4">
          <p className="text-gray-700 text-sm">{seasonalAdvice.seasonMessage}</p>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500">{t('averageConsumption')}</p>
              <p className="text-2xl font-bold">{seasonalAdvice.averageUnits} <span className="text-sm">kWh</span></p>
              <p className="text-xs text-gray-400">{t('range')}: {seasonalAdvice.normalRange.min} - {seasonalAdvice.normalRange.max}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">{t('yourUsage')}</p>
              <p className={`text-2xl font-bold ${
                seasonalAdvice.comparison.isHigher ? 'text-red-600' : 'text-green-600'
              }`}>
                {units} <span className="text-sm">kWh</span>
              </p>
              <p className={`text-xs ${
                seasonalAdvice.comparison.isHigher ? 'text-red-500' : 'text-green-500'
              }`}>
                {seasonalAdvice.comparison.isHigher ? '+' : ''}{Math.round(seasonalAdvice.comparison.percentageDiff)}% {t('vsAverage')}
              </p>
            </div>
          </div>
        </div>
        
        <div className={`p-3 rounded-lg mb-4 ${getStatusBackground(seasonalAdvice.comparison.status)}`}>
          <p className="font-medium text-sm">{seasonalAdvice.comparison.message}</p>
          {seasonalAdvice.potentialSavings > 0 && (
            <div className="mt-2">
              <p className="text-sm text-green-600 font-medium">
                💰 {t('potentialSavings')}: ₹{seasonalAdvice.potentialSavings}
              </p>
              <p className="text-xs text-green-500">
                {t('yearlySavings')}: ₹{yearlySavings}
              </p>
            </div>
          )}
          <div className="flex items-center gap-2 mt-2">
            <Leaf size={14} className="text-green-500" />
            <p className="text-xs text-gray-500">
              🌍 {t('co2Impact')}: {seasonalAdvice.co2Impact} kg
            </p>
          </div>
        </div>
      </div>
      
      {/* Energy Score Card */}
      <div className="card bg-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Award size={20} className="text-yellow-500" />
            {t('energyScore')}
          </h3>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center ${getScoreColor(energyScore.score)}`}>
              <span className="text-2xl font-bold">{energyScore.score}</span>
            </div>
            <p className="mt-1 font-semibold text-sm">{t('grade')} {energyScore.grade}</p>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700 mb-2">{energyScore.feedback}</p>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${getScoreGradient(energyScore.score)} transition-all duration-500`}
                style={{ width: `${energyScore.score}%` }}
              />
            </div>
            <div className="flex justify-between mt-1 text-xs text-gray-400">
              <span>{t('poor')}</span>
              <span>{t('average')}</span>
              <span>{t('excellent')}</span>
            </div>
          </div>
        </div>
        
        {/* Badges if any */}
        {energyScore.badges && energyScore.badges.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {energyScore.badges.map((badge, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded-full">
                <span>{badge.icon}</span> {badge.name}
              </span>
            ))}
          </div>
        )}
      </div>
      
      {/* Community Comparison */}
      <div className="card bg-white">
        <div className="flex items-center gap-2 mb-3">
          <Target size={18} className="text-blue-500" />
          <h3 className="font-bold text-base">{t('communityComparison')}</h3>
        </div>
        <p className="text-sm text-gray-700 mb-3">{communityComparison.message}</p>
        <div className="relative">
          <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-500"
              style={{ width: `${communityComparison.percentile}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>{t('lessThan')} {communityComparison.percentile}%</span>
            <span>{t('moreThan')} {100 - communityComparison.percentile}%</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          {t('basedOn')} {getAreaLabel()} {t('areaAverages')}
        </p>
        {communityComparison.suggestion && (
          <p className="text-xs text-blue-600 mt-2">
            💡 {communityComparison.suggestion}
          </p>
        )}
      </div>
      
      {/* Tips & Recommendations */}
      <div className="card bg-white">
        <div className="flex items-center gap-2 mb-3">
          <Zap size={18} className="text-yellow-500" />
          <h3 className="font-bold text-base">{t('smartTips')}</h3>
        </div>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {seasonalAdvice.tips.slice(0, 5).map((tip, index) => (
            <div key={index} className="flex items-start gap-2 p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="text-yellow-500 mt-0.5">💡</div>
              <p className="text-sm text-gray-700 flex-1">{tip}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Actionable Recommendations */}
      {seasonalAdvice.recommendations && seasonalAdvice.recommendations.length > 0 && (
        <div className="card bg-white">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-purple-500" />
            <h3 className="font-bold text-base">{t('recommendedActions')}</h3>
          </div>
          <div className="space-y-3">
            {seasonalAdvice.recommendations.slice(0, 3).map((rec, index) => (
              <div key={index} className="border-l-4 border-orange-500 pl-3 py-1">
                <p className="font-medium text-sm">{rec.action}</p>
                <div className="flex flex-wrap gap-3 mt-1 text-xs">
                  <span className="text-green-600">💡 {t('save')}: {rec.estimatedSavings}</span>
                  <span className={`${
                    rec.priority === 'high' ? 'text-red-500' : 
                    rec.priority === 'urgent' ? 'text-red-600' : 'text-orange-500'
                  }`}>
                    📊 {t('priority')}: {rec.priorityLabel || rec.priority}
                  </span>
                  <span className="text-gray-500">⚙️ {t('difficulty')}: {rec.difficulty}</span>
                </div>
                {rec.cost && (
                  <p className="text-xs text-gray-500 mt-1">💰 {t('cost')}: {rec.cost}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Previous Month Comparison (if available) */}
      {seasonalAdvice.previousComparison && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3">
          <div className="flex items-center gap-2">
            {seasonalAdvice.previousComparison.trend === 'increasing' ? (
              <TrendingUp size={16} className="text-red-500" />
            ) : (
              <TrendingDown size={16} className="text-green-500" />
            )}
            <p className="text-xs font-medium text-gray-700">
              {seasonalAdvice.previousComparison.message}
            </p>
          </div>
          {seasonalAdvice.previousComparison.advice && (
            <p className="text-xs text-gray-600 mt-1 ml-6">
              💡 {seasonalAdvice.previousComparison.advice}
            </p>
          )}
        </div>
      )}
      
      {/* Bill Saving Calculator */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <DollarSign size={16} className="text-green-600" />
          <h4 className="font-semibold text-sm">{t('savingCalculator')}</h4>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-xs text-gray-500">{t('daily')}</p>
            <p className="font-bold text-sm text-green-600">₹{(monthlySavings / 30).toFixed(0)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">{t('monthly')}</p>
            <p className="font-bold text-sm text-green-600">₹{monthlySavings}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">{t('yearly')}</p>
            <p className="font-bold text-sm text-green-600">₹{yearlySavings}</p>
          </div>
        </div>
        {monthlySavings > 0 && (
          <p className="text-xs text-center text-green-600 mt-2">
            💰 {t('startSavingToday')}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default SeasonalInsights;