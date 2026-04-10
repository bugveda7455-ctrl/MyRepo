import { TARIFF_RATES } from '../utils/constants';

export class BillCalculator {
  static calculateDomesticBill(units) {
    const slabs = TARIFF_RATES.domestic.slabs;
    let energyCharge = 0;
    let remainingUnits = units;
    
    for (const slab of slabs) {
      if (remainingUnits <= 0) break;
      
      const slabRange = slab.max - slab.min + 1;
      const slabUnits = Math.min(remainingUnits, slabRange);
      energyCharge += slabUnits * slab.rate;
      remainingUnits -= slabUnits;
    }
    
    // Find applicable fixed charge
    let fixedCharge = 50;
    for (const slab of slabs) {
      if (units >= slab.min && units <= slab.max) {
        fixedCharge = slab.fixedCharge;
        break;
      }
      // For units beyond last slab
      if (units > slab.max && slab.max === Infinity) {
        fixedCharge = slab.fixedCharge;
      }
    }
    
    const total = Math.round(energyCharge + fixedCharge);
    return { energyCharge: Math.round(energyCharge), fixedCharge, total };
  }
  
  static calculateCommercialBill(units) {
    const slab = TARIFF_RATES.commercial.slabs[0];
    const energyCharge = units * slab.rate;
    const fixedCharge = slab.fixedCharge;
    const total = Math.round(energyCharge + fixedCharge);
    return { energyCharge: Math.round(energyCharge), fixedCharge, total };
  }
  
  static calculateIndustrialBill(units) {
    const slab = TARIFF_RATES.industrial.slabs[0];
    const energyCharge = units * slab.rate;
    const fixedCharge = slab.fixedCharge;
    const total = Math.round(energyCharge + fixedCharge);
    return { energyCharge: Math.round(energyCharge), fixedCharge, total };
  }
  
  static calculateBill(units, connectionType) {
    switch(connectionType) {
      case 'domestic':
        return this.calculateDomesticBill(units);
      case 'commercial':
        return this.calculateCommercialBill(units);
      case 'industrial':
        return this.calculateIndustrialBill(units);
      default:
        return this.calculateDomesticBill(units);
    }
  }
  
  static getPerUnitCost(actualBill, units) {
    if (units === 0 || !units) return 0;
    return (actualBill / units).toFixed(2);
  }
  
  static getSlabInfo(units, connectionType) {
    const rates = TARIFF_RATES[connectionType];
    if (!rates) return null;
    
    for (const slab of rates.slabs) {
      if (units >= slab.min && (units <= slab.max || slab.max === Infinity)) {
        return slab;
      }
    }
    return null;
  }
  
  static analyzeConsumption(units, previousUnits = null) {
    const analysis = {
      level: 'normal',
      message: '',
      percentageChange: 0,
    };
    
    if (previousUnits && previousUnits > 0) {
      analysis.percentageChange = ((units - previousUnits) / previousUnits) * 100;
      
      if (analysis.percentageChange > 50) {
        analysis.level = 'very_high';
        analysis.message = 'Consumption has increased dramatically';
      } else if (analysis.percentageChange > 20) {
        analysis.level = 'high';
        analysis.message = 'Consumption has increased significantly';
      } else if (analysis.percentageChange < -20) {
        analysis.level = 'low';
        analysis.message = 'Good job! Consumption has decreased';
      }
    }
    
    if (units > 500) {
      analysis.level = 'very_high';
      analysis.message = 'Very high consumption detected';
    } else if (units > 300 && analysis.level === 'normal') {
      analysis.level = 'high';
      analysis.message = 'High consumption detected';
    }
    
    return analysis;
  }
}