// src/context/BillContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  getAllBillsFromDB, 
  saveBillToDB, 
  deleteBillFromDB,
  deleteAllBillsFromDB,
  getStatisticsFromDB,
  getBillsByFilterFromDB
} from '../services/dataServices';
import toast from 'react-hot-toast';

const BillContext = createContext();

export const useBill = () => {
  const context = useContext(BillContext);
  if (!context) {
    throw new Error('useBill must be used within BillProvider');
  }
  return context;
};

export const BillProvider = ({ children }) => {
  const [billHistory, setBillHistory] = useState([]);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'all', searchTerm: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const bills = await getAllBillsFromDB();
      // Remove duplicates based on id or timestamp
      const uniqueBills = removeDuplicates(bills);
      setBillHistory(uniqueBills);
      
      const stats = await getStatisticsFromDB();
      setStatistics(stats);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to remove duplicate bills
  const removeDuplicates = (bills) => {
    const uniqueMap = new Map();
    
    bills.forEach(bill => {
      // Create a unique key using id or combination of fields
      const key = bill.id || `${bill.timestamp}-${bill.units}-${bill.actualBill}`;
      if (!uniqueMap.has(key)) {
        uniqueMap.set(key, bill);
      }
    });
    
    return Array.from(uniqueMap.values());
  };

  const addToHistory = async (analysis) => {
    try {
      // Check if bill already exists (prevent duplicates)
      const existingBill = billHistory.find(bill => 
        bill.timestamp === analysis.timestamp && 
        bill.units === analysis.units &&
        bill.actualBill === analysis.actualBill
      );
      
      if (existingBill) {
        toast.info('This bill is already in your history');
        return existingBill;
      }
      
      // Remove any existing id to avoid conflicts
      const { id, ...analysisWithoutId } = analysis;
      
      // Save to database
      const savedBill = await saveBillToDB(analysisWithoutId);
      
      // Update state without duplicates
      setBillHistory(prev => {
        const newHistory = [savedBill, ...prev];
        return removeDuplicates(newHistory);
      });
      
      // Update statistics
      const stats = await getStatisticsFromDB();
      setStatistics(stats);
      
      toast.success('Bill saved to history!');
      return savedBill;
    } catch (error) {
      console.error('Failed to save bill:', error);
      toast.error('Failed to save bill to history');
      throw error;
    }
  };
  
  const saveBill = async (analysis) => {
    return addToHistory(analysis);
  };
  
  const removeSavedBill = async (id) => {
    try {
      await deleteBillFromDB(id);
      
      // Update state
      setBillHistory(prev => prev.filter(bill => bill.id !== id));
      
      // Update statistics
      const stats = await getStatisticsFromDB();
      setStatistics(stats);
      
      toast.success('Bill deleted successfully!');
    } catch (error) {
      console.error('Failed to delete bill:', error);
      toast.error('Failed to delete bill');
      throw error;
    }
  };
  
  const clearAllHistory = async () => {
    try {
      await deleteAllBillsFromDB();
      setBillHistory([]);
      setStatistics(null);
      toast.success('All history cleared!');
    } catch (error) {
      console.error('Failed to clear history:', error);
      toast.error('Failed to clear history');
    }
  };
  
  const filterBills = async (newFilters) => {
    setFilters(newFilters);
    try {
      const filtered = await getBillsByFilterFromDB(newFilters);
      return filtered;
    } catch (error) {
      console.error('Failed to filter bills:', error);
      return billHistory;
    }
  };
  
  return (
    <BillContext.Provider value={{
      billHistory,
      currentAnalysis,
      statistics,
      loading,
      filters,
      setCurrentAnalysis,
      addToHistory,
      saveBill,
      removeSavedBill,
      clearAllHistory,
      filterBills,
      reloadData: loadData
    }}>
      {children}
    </BillContext.Provider>
  );
};