import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Zap, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const StatsCard = ({ analysis }) => {
  const { t } = useLanguage();
  
  if (!analysis) return null;
  
  const isHigher = analysis.difference > 0;
  
  const stats = [
    { 
      label: t('unitsConsumed'), 
      value: `${analysis.units} kWh`, 
      icon: Zap, 
      color: 'bg-blue-100 text-blue-600' 
    },
    { 
      label: t('estimatedBill'), 
      value: `₹${analysis.estimatedBill}`, 
      icon: DollarSign, 
      color: 'bg-green-100 text-green-600' 
    },
    { 
      label: t('actualBill'), 
      value: `₹${analysis.actualBill}`, 
      icon: DollarSign, 
      color: 'bg-purple-100 text-purple-600' 
    },
    { 
      label: t('difference'), 
      value: `${isHigher ? '+' : ''}₹${analysis.difference}`, 
      icon: isHigher ? TrendingUp : TrendingDown,
      color: isHigher ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
    },
  ];
  
  return (
    <div className="card mb-5">
      <h3 className="font-semibold text-gray-500 mb-4">📊 {t('billSummary')}</h3>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="p-3 bg-gray-50 rounded-xl">
            <div className={`${stat.color} rounded-full w-8 h-8 flex items-center justify-center mb-2`}>
              <stat.icon size={16} />
            </div>
            <p className="text-xs text-gray-500">{stat.label}</p>
            <p className="text-lg font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCard;