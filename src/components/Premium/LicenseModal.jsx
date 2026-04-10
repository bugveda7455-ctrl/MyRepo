// src/components/Premium/LicenseModal.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePremium } from '../../context/PremiumContext';
import { useLanguage } from '../../context/LanguageContext';
import { X, Crown, Check, Zap, Clock, Calendar, Infinity } from 'lucide-react';
import toast from 'react-hot-toast';

const LicenseModal = ({ isOpen, onClose }) => {
  const { activateLicense, getPricingPlans, isPremium } = usePremium();
  const { t } = useLanguage();
  const [licenseKey, setLicenseKey] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [isLoading, setIsLoading] = useState(false);

  const plans = getPricingPlans();

  const handleActivate = async () => {
    if (!licenseKey.trim()) {
      toast.error('Please enter license key');
      return;
    }
    setIsLoading(true);
    const success = await activateLicense(licenseKey);
    setIsLoading(false);
    if (success) {
      setLicenseKey('');
      onClose();
    }
  };

  const handlePurchase = (planId) => {
    // Redirect to payment gateway
    toast.success(`Redirecting to payment for ${plans[planId].name}...`);
    // In production, integrate with Razorpay/Stripe
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-t-2xl">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-3">
                <Crown size={32} />
                <div>
                  <h2 className="text-2xl font-bold">Premium Access</h2>
                  <p className="text-sm opacity-90">Unlock all features</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              {isPremium ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-xl font-bold mb-2">Premium Active!</h3>
                  <p className="text-gray-500">You have full access to all features</p>
                </div>
              ) : (
                <>
                  {/* License Key Input */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium mb-2">
                      Enter License Key
                    </label>
                    <input
                      type="text"
                      value={licenseKey}
                      onChange={(e) => setLicenseKey(e.target.value.toUpperCase())}
                      placeholder="BBA-XXXX-XXXX-XXXX"
                      className="input-field font-mono text-center"
                    />
                    <button
                      onClick={handleActivate}
                      disabled={isLoading}
                      className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50"
                    >
                      {isLoading ? 'Activating...' : 'Activate License'}
                    </button>
                    <p className="text-xs text-gray-400 text-center mt-2">
                      Don't have a license? Purchase below
                    </p>
                  </div>

                  {/* Pricing Plans */}
                  <div className="border-t pt-6">
                    <h3 className="font-bold text-lg mb-4 text-center">Purchase Premium</h3>
                    
                    <div className="space-y-3">
                      {/* Monthly Plan */}
                      <div
                        onClick={() => setSelectedPlan('monthly')}
                        className={`border rounded-xl p-4 cursor-pointer transition-all ${
                          selectedPlan === 'monthly'
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold">Monthly Plan</h4>
                            <p className="text-xs text-gray-500">Flexible monthly access</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">₹199</p>
                            <p className="text-xs text-gray-500">/month</p>
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">All Features</span>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">Email Support</span>
                        </div>
                      </div>

                      {/* Yearly Plan */}
                      <div
                        onClick={() => setSelectedPlan('yearly')}
                        className={`border rounded-xl p-4 cursor-pointer transition-all relative ${
                          selectedPlan === 'yearly'
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        {plans.yearly.popular && (
                          <div className="absolute -top-2 right-4">
                            <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                              Popular
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold">Yearly Plan</h4>
                            <p className="text-xs text-gray-500">Best value for money</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">₹1,999</p>
                            <p className="text-xs text-green-600">Save ₹389</p>
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">All Features</span>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">Priority Support</span>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">Save 16%</span>
                        </div>
                      </div>

                      {/* Lifetime Plan */}
                      <div
                        onClick={() => setSelectedPlan('lifetime')}
                        className={`border rounded-xl p-4 cursor-pointer transition-all ${
                          selectedPlan === 'lifetime'
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold">Lifetime Plan</h4>
                            <p className="text-xs text-gray-500">One-time payment</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">₹4,999</p>
                            <p className="text-xs text-green-600">Best deal!</p>
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">All Features</span>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">Lifetime Updates</span>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">Priority Support</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handlePurchase(selectedPlan)}
                      className="w-full mt-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-bold hover:from-orange-600 hover:to-orange-700 transition-all"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </>
              )}

              {/* Features List */}
              <div className="border-t mt-6 pt-6">
                <h3 className="font-semibold mb-3">Premium Features</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>PDF Export with full analytics</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>Advanced consumption patterns</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>Unlimited bill history</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>Cloud sync across devices</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>Bill OCR from images</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>Priority email support</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LicenseModal;