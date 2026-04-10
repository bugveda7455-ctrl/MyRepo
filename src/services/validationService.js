export class ValidationService {
  static validateReading(reading) {
    if (!reading && reading !== 0) return { valid: false, message: 'Reading is required' };
    const num = parseFloat(reading);
    if (isNaN(num)) return { valid: false, message: 'Please enter a valid number' };
    if (num < 0) return { valid: false, message: 'Reading cannot be negative' };
    if (num > 999999) return { valid: false, message: 'Reading seems too high' };
    return { valid: true, value: num };
  }
  
  static validateBillAmount(amount) {
    if (!amount && amount !== 0) return { valid: false, message: 'Bill amount is required' };
    const num = parseFloat(amount);
    if (isNaN(num)) return { valid: false, message: 'Please enter a valid amount' };
    if (num < 0) return { valid: false, message: 'Amount cannot be negative' };
    if (num > 100000) return { valid: false, message: 'Amount seems too high' };
    return { valid: true, value: num };
  }
  
  static validateReadings(prevReading, currReading) {
    const prevValid = this.validateReading(prevReading);
    if (!prevValid.valid) return prevValid;
    
    const currValid = this.validateReading(currReading);
    if (!currValid.valid) return currValid;
    
    if (currValid.value < prevValid.value) {
      return { valid: false, message: 'Current reading cannot be less than previous reading' };
    }
    
    const units = currValid.value - prevValid.value;
    if (units > 10000) {
      return { valid: false, message: 'Units consumed seem too high. Please verify readings.' };
    }
    
    return { valid: true, units, prevValue: prevValid.value, currValue: currValid.value };
  }
}