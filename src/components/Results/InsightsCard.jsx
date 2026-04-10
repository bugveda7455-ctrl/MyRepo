import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Lightbulb, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const InsightsCard = ({ analysis }) => {
  const { t } = useLanguage();
  
  // Add null check
  if (!analysis) {
    return null;
  }
  
  const insights = [
    {
      icon: Lightbulb,
      text: `${t('perUnitCost')} ${analysis.perUnitCost}`,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
  ];
  
  if (analysis.slabInfo && analysis.units > 300) {
    insights.push({
      icon: TrendingUp,
      text: t('slabHigher'),
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    });
  }
  
  if (analysis.consumptionAnalysis?.level === 'very_high' || analysis.consumptionAnalysis?.level === 'high') {
    insights.push({
      icon: AlertCircle,
      text: t('consumptionHigh'),
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    });
  } else if (analysis.consumptionAnalysis?.level === 'low') {
    insights.push({
      icon: CheckCircle,
      text: analysis.consumptionAnalysis.message,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    });
  }
  
  return (
    <div className="card mb-5">
      <h3 className="font-bold text-lg mb-3 flex items-center">
        <span className="text-2xl mr-2">💡</span>
        {t('insights')}
      </h3>
      <div className="space-y-2">
        {insights.map((insight, index) => (
          <div key={index} className={`${insight.bgColor} rounded-xl p-3 flex items-center`}>
            <insight.icon size={18} className={`${insight.color} mr-2`} />
            <p className="text-gray-700 text-sm">{insight.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsCard;