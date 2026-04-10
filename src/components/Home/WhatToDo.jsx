import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { CheckCircle, Phone, FileCheck, Clock, Mail, Building } from 'lucide-react';

const WhatToDo = () => {
  const { t } = useLanguage();
  
  const actions = [
    { icon: CheckCircle, text: t('action1'), color: 'text-green-600', bg: 'bg-green-50' },
    { icon: FileCheck, text: t('action2'), color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Phone, text: t('action3'), color: 'text-orange-600', bg: 'bg-orange-50' },
    { icon: Clock, text: t('action4'), color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: Mail, text: t('action5'), color: 'text-red-600', bg: 'bg-red-50' },
  ];
  
  return (
    <div className="card w-full h-full hover:shadow-lg transition-shadow duration-300">
      <h3 className="font-bold text-lg mb-4 flex items-center">
        <span className="text-2xl mr-2">🔧</span>
        {t('whatToDo')}
      </h3>
      <div className="space-y-3">
        {actions.map((action, index) => (
          <div key={index} className={`flex items-start p-2 rounded-lg ${action.bg} transition-all hover:shadow-sm`}>
            <action.icon size={18} className={`${action.color} mr-2 mt-0.5 flex-shrink-0`} />
            <p className="text-gray-700 text-sm">{action.text}</p>
          </div>
        ))}
      </div>
      {/* Helpful Tip */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Building size={14} />
          <span>Visit your nearest UPPCL office for urgent issues</span>
        </div>
      </div>
    </div>
  );
};

export default WhatToDo;