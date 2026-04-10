import { useState } from 'react';
import { BillCalculator } from '../services/billCalculator';
import { ValidationService } from '../services/validationService';
import { useBill } from '../context/BillContext';

export const useBillAnalysis = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { setCurrentAnalysis, addToHistory } = useBill();
  
  const analyzeBill = async (formData) => {
    setLoading(true);
    setError(null);
    
    try {
      // Validate readings
      const readingValidation = ValidationService.validateReadings(
        formData.prevReading,
        formData.currReading
      );
      
      if (!readingValidation.valid) {
        throw new Error(readingValidation.message);
      }
      
      // Validate bill amount
      const billValidation = ValidationService.validateBillAmount(formData.billAmount);
      if (!billValidation.valid) {
        throw new Error(billValidation.message);
      }
      
      const units = readingValidation.units;
      const actualBill = billValidation.value;
      
      // Calculate estimated bill
      const estimated = BillCalculator.calculateBill(units, formData.connectionType);
      
      // Calculate difference
      const difference = actualBill - estimated.total;
      const isHigher = difference > 0;
      const perUnitCost = BillCalculator.getPerUnitCost(actualBill, units);
      
      // Get slab info
      const slabInfo = BillCalculator.getSlabInfo(units, formData.connectionType);
      
      // Analyze consumption
      const consumptionAnalysis = BillCalculator.analyzeConsumption(units);
      
      const analysisResult = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        units: units,
        estimatedBill: estimated.total,
        actualBill: actualBill,
        difference: difference,
        isHigher: isHigher,
        perUnitCost: perUnitCost,
        energyCharge: estimated.energyCharge,
        fixedCharge: estimated.fixedCharge,
        slabInfo: slabInfo,
        consumptionAnalysis: consumptionAnalysis,
        formData: { ...formData },
      };
      
      console.log('Analysis result created:', analysisResult); // Debug log
      
      setCurrentAnalysis(analysisResult);
      addToHistory(analysisResult);
      
      return analysisResult;
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  
  return { analyzeBill, loading, error };
};