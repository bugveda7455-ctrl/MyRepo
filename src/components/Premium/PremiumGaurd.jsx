// src/components/Premium/PremiumGuard.jsx
import React from 'react';
import { usePremium } from '../../context/PremiumContext';
import { useLanguage } from '../../context/LanguageContext';
import { Crown, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const PremiumGuard = ({ feature, children, fallback }) => {
  const { canAccessFeature, setShowLicenseModal, isTrialActive, trialDaysLeft } = usePremium();
  const { t } = useLanguage();

  const canAccess = canAccessFeature(feature);

  const handleUpgradeClick = () => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <div className="font-semibold">Premium Feature</div>
        <div className="text-sm">Upgrade to access {feature.replace(/([A-Z])/g, ' $1').trim()}</div>
        <button
          onClick={() => {
            toast.dismiss(t.id);
            setShowLicenseModal(true);
          }}
          className="mt-2 bg-orange-500 text-white px-4 py-1 rounded-lg text-sm"
        >
          Upgrade Now
        </button>
      </div>
    ), { duration: 5000 });
  };

  if (!canAccess) {
    if (fallback) {
      return fallback;
    }
    
    return (
      <div className="relative">
        <div className="opacity-50 pointer-events-none">
          {children}
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/5 rounded-xl">
          <button
            onClick={handleUpgradeClick}
            className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 hover:shadow-xl transition-all"
          >
            <Crown size={18} className="text-yellow-500" />
            <span className="font-semibold text-sm">Premium Feature</span>
            <Lock size={14} className="text-gray-400" />
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default PremiumGuard;