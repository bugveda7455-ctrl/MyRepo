// src/services/databaseService.js
import { openDB } from 'idb';

const DB_NAME = 'BijliBillAnalyzerDB';
const DB_VERSION = 2; // Incremented version
const STORE_NAME = 'billHistory';

// Initialize database
export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, newVersion, transaction) {
      // Drop existing store if needed (for version upgrade)
      if (oldVersion < 2) {
        if (db.objectStoreNames.contains(STORE_NAME)) {
          db.deleteObjectStore(STORE_NAME);
        }
      }
      
      // Create store with auto-incrementing key
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { 
          keyPath: 'id', 
          autoIncrement: true 
        });
        
        // Create indexes for better querying
        store.createIndex('timestamp', 'timestamp');
        store.createIndex('units', 'units');
        store.createIndex('actualBill', 'actualBill');
        store.createIndex('isHigher', 'isHigher');
        store.createIndex('createdAt', 'createdAt');
      }
    },
  });
};

// Save bill to database (without manual id)
export const saveBillToDB = async (bill) => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  
  // Remove any existing id to let auto-increment work
  const billToSave = { ...bill };
  delete billToSave.id; // Remove id if exists to avoid conflicts
  
  // Add required fields
  billToSave.timestamp = billToSave.timestamp || new Date().toISOString();
  billToSave.createdAt = new Date().toISOString();
  
  try {
    const id = await store.add(billToSave);
    await tx.done;
    return { ...billToSave, id };
  } catch (error) {
    console.error('Error saving bill:', error);
    throw error;
  }
};



// Get all bills from database
export const getAllBillsFromDB = async () => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readonly');
  const store = tx.objectStore(STORE_NAME);
  const bills = await store.getAll();
  await tx.done;
  
  // Sort by timestamp descending
  return bills.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

// Add this function to databaseService.js
export const removeDuplicateBills = async () => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  const bills = await store.getAll();
  
  const uniqueMap = new Map();
  const duplicatesToDelete = [];
  
  bills.forEach(bill => {
    // Create unique key
    const key = `${bill.timestamp}-${bill.units}-${bill.actualBill}`;
    if (uniqueMap.has(key)) {
      duplicatesToDelete.push(bill.id);
    } else {
      uniqueMap.set(key, bill);
    }
  });
  
  // Delete duplicates
  for (const id of duplicatesToDelete) {
    await store.delete(id);
  }
  
  await tx.done;
  console.log(`Removed ${duplicatesToDelete.length} duplicate bills`);
  return duplicatesToDelete.length;
};

// Get bill by ID
export const getBillByIdFromDB = async (id) => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readonly');
  const store = tx.objectStore(STORE_NAME);
  const bill = await store.get(id);
  await tx.done;
  return bill;
};

// Update bill in database
export const updateBillInDB = async (bill) => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  await store.put(bill);
  await tx.done;
};

// Delete bill from database
export const deleteBillFromDB = async (id) => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  await store.delete(id);
  await tx.done;
};

// Delete all bills
export const deleteAllBillsFromDB = async () => {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  await store.clear();
  await tx.done;
};

// Get bills by filter
export const getBillsByFilterFromDB = async (filter) => {
  const bills = await getAllBillsFromDB();
  
  let filtered = bills;
  
  if (filter.startDate) {
    filtered = filtered.filter(b => new Date(b.timestamp) >= new Date(filter.startDate));
  }
  if (filter.endDate) {
    filtered = filtered.filter(b => new Date(b.timestamp) <= new Date(filter.endDate));
  }
  if (filter.minUnits) {
    filtered = filtered.filter(b => b.units >= filter.minUnits);
  }
  if (filter.maxUnits) {
    filtered = filtered.filter(b => b.units <= filter.maxUnits);
  }
  if (filter.status && filter.status !== 'all') {
    filtered = filtered.filter(b => b.isHigher === (filter.status === 'high'));
  }
  
  return filtered;
};

// Get statistics
export const getStatisticsFromDB = async () => {
  const bills = await getAllBillsFromDB();
  
  if (bills.length === 0) {
    return {
      totalBills: 0,
      averageBill: 0,
      averageUnits: 0,
      highestBill: 0,
      lowestBill: 0,
      totalUnits: 0,
      totalAmount: 0,
      highBillCount: 0,
      lowBillCount: 0
    };
  }
  
  const totalAmount = bills.reduce((sum, b) => sum + (b.actualBill || 0), 0);
  const totalUnits = bills.reduce((sum, b) => sum + (b.units || 0), 0);
  const highBillCount = bills.filter(b => b.isHigher).length;
  
  return {
    totalBills: bills.length,
    averageBill: Math.round(totalAmount / bills.length),
    averageUnits: Math.round(totalUnits / bills.length),
    highestBill: Math.max(...bills.map(b => b.actualBill || 0)),
    lowestBill: Math.min(...bills.map(b => b.actualBill || 0)),
    totalUnits,
    totalAmount,
    highBillCount,
    lowBillCount: bills.length - highBillCount
  };
};