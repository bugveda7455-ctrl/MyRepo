// src/context/PremiumContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const PremiumContext = createContext();

export const usePremium = () => {
  const context = useContext(PremiumContext);
  if (!context) {
    throw new Error('usePremium must be used within PremiumProvider');
  }
  return context;
};

export const PremiumProvider = ({ children }) => {
  const [isPremium, setIsPremium] = useState(false);
  const [licenseKey, setLicenseKey] = useState(null);
  const [licenseDetails, setLicenseDetails] = useState(null);
  const [showLicenseModal, setShowLicenseModal] = useState(false);

  // Premium features list
  const premiumFeatures = {
    dashboard: { name: 'Dashboard', description: 'View consumption analytics' },
    history: { name: 'Bill History', description: 'Access all past bills' },
    pdfExport: { name: 'PDF Export', description: 'Export reports as PDF' },
    advancedAnalytics: { name: 'Advanced Analytics', description: 'Detailed consumption patterns' },
    unlimitedHistory: { name: 'Unlimited History', description: 'Store unlimited bill history' },
    compareBills: { name: 'Compare Bills', description: 'Compare multiple bills' },
  };

  // Load license from localStorage
  useEffect(() => {
    const savedLicense = localStorage.getItem('premium_license');
    if (savedLicense) {
      try {
        const license = JSON.parse(savedLicense);
        if (new Date(license.expiryDate) > new Date()) {
          setIsPremium(true);
          setLicenseDetails(license);
          setLicenseKey(license.key);
        } else {
          localStorage.removeItem('premium_license');
        }
      } catch (e) {
        console.error('Invalid license');
      }
    }
  }, []);

  // Validate license key
  const validateLicense = async (key) => {
    // This would normally call your backend API
    // For demo, we'll validate with a pattern
    const licensePattern = /^BBA-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
    
    if (!licensePattern.test(key)) {
      toast.error('Invalid license key format');
      return false;
    }

    // Demo validation - in production, verify with backend
    const expiryDate = new Date();
    expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    
    const license = {
      key: key,
      type: 'premium',
      issuedDate: new Date().toISOString(),
      expiryDate: expiryDate.toISOString(),
    };
    
    localStorage.setItem('premium_license', JSON.stringify(license));
    setIsPremium(true);
    setLicenseDetails(license);
    setLicenseKey(key);
    toast.success('License activated successfully! Premium features unlocked.');
    return true;
  };

  // Check if feature is accessible
  const canAccessFeature = (featureName) => {
    if (isPremium) return true;
    return false;
  };

  // Activate license
  const activateLicense = (key) => {
    return validateLicense(key);
  };

  // Deactivate license
  const deactivateLicense = () => {
    localStorage.removeItem('premium_license');
    setIsPremium(false);
    setLicenseDetails(null);
    setLicenseKey(null);
    toast.info('License deactivated');
  };

  // Get pricing plans
  const getPricingPlans = () => {
    return {
      monthly: {
        name: 'Monthly Plan',
        price: 199,
        priceId: 'price_monthly',
        features: ['Dashboard Access', 'Bill History', 'PDF Export', 'Advanced Analytics', 'Email Support']
      },
      yearly: {
        name: 'Yearly Plan',
        price: 1999,
        priceId: 'price_yearly',
        features: ['All Monthly Features', 'Priority Support', 'Save 16%', 'Monthly Reports'],
        popular: true
      },
      lifetime: {
        name: 'Lifetime Plan',
        price: 4999,
        priceId: 'price_lifetime',
        features: ['All Features Forever', 'Priority Support', 'Lifetime Updates', 'Best Value']
      }
    };
  };

  const value = {
    isPremium,
    licenseDetails,
    showLicenseModal,
    setShowLicenseModal,
    premiumFeatures,
    canAccessFeature,
    activateLicense,
    deactivateLicense,
    getPricingPlans
  };

  return (
    <PremiumContext.Provider value={value}>
      {children}
    </PremiumContext.Provider>
  );
};