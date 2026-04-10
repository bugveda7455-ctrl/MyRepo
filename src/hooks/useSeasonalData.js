import { useState, useEffect } from 'react';

export const useSeasonalData = (units, connectionType) => {
  const [seasonalData, setSeasonalData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    if (units && units > 0) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const currentMonth = new Date().getMonth() + 1;
        const data = getSeasonalAdvice(units, currentMonth);
        setSeasonalData(data);
        setLoading(false);
      }, 500);
    }
  }, [units, connectionType]);
  
  return { seasonalData, loading };
};