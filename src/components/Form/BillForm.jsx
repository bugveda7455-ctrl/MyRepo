import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useBillAnalysis } from '../../hooks/useBillAnalysis';
import Button from '../Common/Button';
import FormInput from './FormInput';
import { DISCOMS, CONNECTION_TYPES } from '../../utils/constants';
import toast from 'react-hot-toast';
import { Info, HelpCircle } from 'lucide-react';

const BillForm = ({ onAnalysisComplete }) => {
  const { t } = useLanguage();
  const { analyzeBill, loading } = useBillAnalysis();
  const [formData, setFormData] = useState({
    prevReading: '',
    currReading: '',
    billAmount: '',
    connectionType: 'domestic',
    discom: 'uppcl',
  });
  const [errors, setErrors] = useState({});
  
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.prevReading) {
      newErrors.prevReading = t('errorRequired');
    } else if (parseFloat(formData.prevReading) < 0) {
      newErrors.prevReading = t('errorInvalidNumber');
    }
    
    if (!formData.currReading) {
      newErrors.currReading = t('errorRequired');
    } else if (parseFloat(formData.currReading) < 0) {
      newErrors.currReading = t('errorInvalidNumber');
    }
    
    if (!formData.billAmount) {
      newErrors.billAmount = t('errorRequired');
    } else if (parseFloat(formData.billAmount) < 0) {
      newErrors.billAmount = t('errorInvalidNumber');
    }
    
    // Validate reading order
    if (formData.prevReading && formData.currReading) {
      const prev = parseFloat(formData.prevReading);
      const curr = parseFloat(formData.currReading);
      if (curr <= prev) {
        newErrors.currReading = t('errorReadingLess');
      }
      
      // Check for unusually high consumption
      const units = curr - prev;
      if (units > 10000) {
        newErrors.currReading = t('errorHighUnits');
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form', {
        duration: 3000,
        icon: '⚠️',
      });
      return;
    }
    
    try {
      const result = await analyzeBill(formData);
      console.log('Analysis result:', result);
      
      if (result && result.units !== undefined) {
        toast.success('Analysis complete!', {
          icon: '✅',
          duration: 3000,
        });
        onAnalysisComplete(result);
      } else {
        throw new Error('Invalid analysis result');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error(error.message || t('errorAnalysisFailed'), {
        duration: 4000,
        icon: '❌',
      });
    }
  };
  
  // Calculate units preview
  const calculateUnitsPreview = () => {
    if (formData.prevReading && formData.currReading) {
      const prev = parseFloat(formData.prevReading);
      const curr = parseFloat(formData.currReading);
      if (curr > prev && !isNaN(prev) && !isNaN(curr)) {
        return (curr - prev).toFixed(0);
      }
    }
    return null;
  };
  
  const unitsPreview = calculateUnitsPreview();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-full sm:max-w-lg md:max-w-xl mx-auto p-3 sm:p-4 md:p-6"
    >
      <div className="card bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-5 sm:px-6 py-4 sm:py-5">
          <h2 className="text-lg sm:text-xl font-bold text-white text-center">
            {t('enterDetails')}
          </h2>
          <p className="text-xs sm:text-sm text-orange-100 text-center mt-1">
            {t('formHint')}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 md:p-6 space-y-4 sm:space-y-5">
          {/* Reading Inputs Row (2 columns on larger screens) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label={t('previousReading')}
              type="number"
              value={formData.prevReading}
              onChange={(val) => handleChange('prevReading', val)}
              placeholder="e.g., 12345"
              icon="📖"
              error={errors.prevReading}
              required
            />
            
            <FormInput
              label={t('currentReading')}
              type="number"
              value={formData.currReading}
              onChange={(val) => handleChange('currReading', val)}
              placeholder="e.g., 12789"
              icon="⚡"
              error={errors.currReading}
              required
            />
          </div>
          
          {/* Units Preview */}
          {unitsPreview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-blue-50 rounded-xl p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Info size={16} className="text-blue-500" />
                <span className="text-sm text-blue-700">Calculated Units:</span>
              </div>
              <span className="text-xl font-bold text-blue-600">{unitsPreview} kWh</span>
            </motion.div>
          )}
          
          <FormInput
            label={t('billAmount')}
            type="number"
            value={formData.billAmount}
            onChange={(val) => handleChange('billAmount', val)}
            placeholder="₹ 0"
            icon="₹"
            error={errors.billAmount}
            required
          />
          
          {/* Selectors Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                {t('connectionType')}
              </label>
              <select
                value={formData.connectionType}
                onChange={(e) => handleChange('connectionType', e.target.value)}
                className="input-field w-full"
              >
                {CONNECTION_TYPES.map(type => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                {t('discom')}
              </label>
              <select
                value={formData.discom}
                onChange={(e) => handleChange('discom', e.target.value)}
                className="input-field w-full"
              >
                {DISCOMS.map(discom => (
                  <option key={discom.id} value={discom.id}>
                    {discom.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Info Box */}
          <div className="bg-gray-50 rounded-xl p-3 flex items-start gap-2">
            <HelpCircle size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-gray-500">
              {t('tooltipUnits')}
            </p>
          </div>
          
          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            loading={loading}
            disabled={loading}
            className="mt-2"
          >
            {loading ? t('analyzing') : t('analyzeBill')}
          </Button>
        </form>
      </div>
    </motion.div>
  );
};

export default BillForm;