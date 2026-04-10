// src/components/Premium/PremiumBanner.jsx
import React from 'react';
import { usePremium } from '../../context/PremiumContext';
import { Crown, Zap } from 'lucide-react';

const PremiumBanner = () => {
  const { isPremium, setShowLicenseModal } = usePremium();

  if (isPremium) {
    return (
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-2 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown size={16} />
            <span className="text-xs font-semibold">Premium Active</span>
          </div>
          <span className="text-[10px] opacity-90">All features unlocked</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-2 rounded-lg cursor-pointer hover:from-orange-600 hover:to-orange-700 transition" onClick={() => setShowLicenseModal(true)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap size={16} />
          <span className="text-xs font-semibold">Free Version</span>
        </div>
        <span className="text-[10px] opacity-90">Upgrade to unlock →</span>
      </div>
    </div>
  );
};

export default PremiumBanner;