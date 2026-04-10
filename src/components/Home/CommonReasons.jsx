import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { AlertTriangle, TrendingUp, Zap, Clock, DollarSign } from 'lucide-react';

const CommonReasons = () => {
  const { t } = useLanguage();
  
  const reasons = [
    { icon: Zap, text: t('reason1'), color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { icon: TrendingUp, text: t('reason2'), color: 'text-orange-600', bg: 'bg-orange-50' },
    { icon: AlertTriangle, text: t('reason3'), color: 'text-red-600', bg: 'bg-red-50' },
    { icon: Clock, text: t('reason4'), color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: DollarSign, text: t('reason5'), color: 'text-blue-600', bg: 'bg-blue-50' },
  ];
  
  return (
    <div className="card w-full h-full hover:shadow-lg transition-shadow duration-300">
      <h3 className="font-bold text-lg mb-4 flex items-center">
        <span className="text-2xl mr-2">⚠️</span>
        {t('commonReasons')}
      </h3>
      <div className="space-y-3">
        {reasons.map((reason, index) => (
          <div key={index} className={`flex items-start p-2 rounded-lg ${reason.bg} transition-all hover:shadow-sm`}>
            <reason.icon size={18} className={`${reason.color} mr-2 mt-0.5 flex-shrink-0`} />
            <p className="text-gray-700 text-sm">{reason.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommonReasons;