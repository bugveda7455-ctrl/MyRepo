import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { FileText, Calculator, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  const { t } = useLanguage();
  
  const steps = [
    { icon: FileText, title: t('step1'), color: 'bg-blue-100 text-blue-600', description: "Enter your meter readings and bill amount" },
    { icon: Calculator, title: t('step2'), color: 'bg-green-100 text-green-600', description: "We calculate based on UP tariff rates" },
    { icon: TrendingUp, title: t('step3'), color: 'bg-purple-100 text-purple-600', description: "Compare and get easy insights" },
  ];
  
  return (
    <div className="card w-full h-full hover:shadow-lg transition-shadow duration-300">
      <h3 className="font-bold text-lg mb-4 flex items-center">
        <span className="text-2xl mr-2">📘</span>
        {t('howItWorks')}
      </h3>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-start group hover:bg-gray-50 p-2 rounded-lg transition-colors">
            <div className={`${step.color} rounded-full w-10 h-10 flex items-center justify-center mr-3 flex-shrink-0 group-hover:scale-110 transition-transform`}>
              <step.icon size={20} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800 text-sm">{step.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;