// src/components/History/HistoryScreen.jsx
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useBill } from '../../context/BillContext';
import { format } from 'date-fns';
import { 
  Trash2, Eye, TrendingUp, TrendingDown, Download, 
  Filter, Calendar, Search, ChevronLeft, ChevronRight,
  BarChart3, DollarSign, Zap, Award, X, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const HistoryScreen = () => {
  const { t } = useLanguage();
  const { billHistory, removeSavedBill, statistics, loading, reloadData } = useBill();
  const [selectedBill, setSelectedBill] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');

  // Filter and sort history
  const getFilteredHistory = () => {
    let filtered = [...billHistory];
    
    if (searchTerm) {
      filtered = filtered.filter(bill => 
        bill.units?.toString().includes(searchTerm) ||
        bill.actualBill?.toString().includes(searchTerm) ||
        format(new Date(bill.timestamp), 'dd MMM yyyy').includes(searchTerm)
      );
    }
    
    if (filterType === 'high') {
      filtered = filtered.filter(bill => bill.isHigher);
    } else if (filterType === 'low') {
      filtered = filtered.filter(bill => !bill.isHigher);
    }
    
    if (sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } else if (sortBy === 'amount') {
      filtered.sort((a, b) => (b.actualBill || 0) - (a.actualBill || 0));
    } else if (sortBy === 'units') {
      filtered.sort((a, b) => (b.units || 0) - (a.units || 0));
    }
    
    return filtered;
  };

  const filteredHistory = getFilteredHistory();

  const handleViewDetails = (bill) => {
    setSelectedBill(bill);
  };

  const handleCloseDetails = () => {
    setSelectedBill(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm(t('confirmDelete'))) {
      await removeSavedBill(id);
    }
  };

  const handleExport = () => {
    const data = JSON.stringify(filteredHistory, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bill-history-${format(new Date(), 'yyyy-MM-dd')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t('exportSuccess'));
  };

  const handleRefresh = async () => {
    await reloadData();
    toast.success('History refreshed!');
  };

  const getStatusBadge = (bill) => {
    if (bill.isHigher) {
      return (
        <span className="badge-error flex items-center gap-1">
          <TrendingUp size={12} /> {t('higher')}
        </span>
      );
    }
    return (
      <span className="badge-success flex items-center gap-1">
        <TrendingDown size={12} /> {t('lower')}
      </span>
    );
  };

  const formatDate = (date) => {
    return format(new Date(date), 'dd MMM yyyy, hh:mm a');
  };

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 text-center">
        <div className="animate-spin text-4xl mb-4">⚡</div>
        <p className="text-gray-500">{t('loadingHistory')}</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
        <h2 className="text-2xl font-bold">{t('billHistory')}</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={handleRefresh}
            className="flex-1 sm:flex-none p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            title={t('refresh')}
          >
            <RefreshCw size={20} />
          </button>
          {filteredHistory.length > 0 && (
            <button
              onClick={handleExport}
              className="flex-1 sm:flex-none p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              title={t('exportData')}
            >
              <Download size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Statistics Cards - Responsive Grid */}
      {statistics && statistics.totalBills > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 size={14} className="text-blue-600" />
              <p className="text-xs text-gray-500">{t('totalBills')}</p>
            </div>
            <p className="text-xl font-bold">{statistics.totalBills}</p>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign size={14} className="text-green-600" />
              <p className="text-xs text-gray-500">{t('avgBill')}</p>
            </div>
            <p className="text-xl font-bold">₹{statistics.averageBill.toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Zap size={14} className="text-orange-600" />
              <p className="text-xs text-gray-500">{t('avgUnits')}</p>
            </div>
            <p className="text-xl font-bold">{statistics.averageUnits}</p>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Award size={14} className="text-purple-600" />
              <p className="text-xs text-gray-500">{t('totalAmount')}</p>
            </div>
            <p className="text-xl font-bold">₹{statistics.totalAmount.toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Search and Filters - Responsive */}
      <div className="space-y-3 mb-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t('searchHistory')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 w-full"
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input-field flex-1"
          >
            <option value="all">{t('allBills')}</option>
            <option value="high">{t('higherBills')}</option>
            <option value="low">{t('lowerBills')}</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field flex-1"
          >
            <option value="date">{t('sortByDate')}</option>
            <option value="amount">{t('sortByAmount')}</option>
            <option value="units">{t('sortByUnits')}</option>
          </select>
        </div>
      </div>

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <div className="card text-center py-10">
          <div className="text-6xl mb-3">📊</div>
          <p className="text-gray-500">{searchTerm || filterType !== 'all' ? t('noMatchingBills') : t('noHistory')}</p>
          <p className="text-xs text-gray-400 mt-2">{t('analyzeFirstBill')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <AnimatePresence>
            {filteredHistory.map((bill, index) => (
              <motion.div
                key={bill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.05 }}
                className="card p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      {getStatusBadge(bill)}
                      <p className="text-xs text-gray-400">
                        <Calendar size={12} className="inline mr-1" />
                        {formatDate(bill.timestamp)}
                      </p>
                    </div>
                    <p className="font-bold text-xl">₹{bill.actualBill?.toLocaleString() || 0}</p>
                    <p className="text-sm text-gray-600">{bill.units || 0} {t('units')}</p>
                    {bill.formData?.connectionType && (
                      <p className="text-xs text-gray-400 mt-1">
                        {bill.formData.connectionType === 'domestic' ? t('domestic') : t('commercial')}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewDetails(bill)}
                      className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      title={t('viewDetails')}
                    >
                      <Eye size={16} className="text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(bill.id)}
                      className="p-2 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                      title={t('delete')}
                    >
                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  </div>
                </div>
                
                {/* Progress bar for consumption */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{t('consumption')}</span>
                    <span>{bill.units || 0} {t('units')}</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        bill.isHigher ? 'bg-red-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(100, ((bill.units || 0) / 500) * 100)}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Bill Details Modal */}
      {selectedBill && (
        <BillDetailsModal bill={selectedBill} onClose={handleCloseDetails} />
      )}
    </div>
  );
};

// Bill Details Modal Component
const BillDetailsModal = ({ bill, onClose }) => {
  const { t } = useLanguage();
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h3 className="font-bold text-lg">{t('billDetails')}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-500">{t('date')}</p>
            <p className="font-medium">{format(new Date(bill.timestamp), 'dd MMM yyyy, hh:mm a')}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">{t('unitsConsumed')}</p>
              <p className="text-xl font-bold">{bill.units || 0} kWh</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">{t('actualBill')}</p>
              <p className="text-xl font-bold">₹{bill.actualBill?.toLocaleString() || 0}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">{t('estimatedBill')}</p>
              <p className="text-xl font-bold">₹{bill.estimatedBill?.toLocaleString() || 0}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">{t('difference')}</p>
              <p className={`text-xl font-bold ${bill.isHigher ? 'text-red-600' : 'text-green-600'}`}>
                {bill.isHigher ? '+' : ''}₹{bill.difference?.toLocaleString() || 0}
              </p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500">{t('perUnitCost')}</p>
            <p className="text-lg font-bold">₹{bill.perUnitCost || 0}</p>
          </div>
          
          {bill.formData && (
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">{t('billDetails')}</p>
              <div className="mt-2 space-y-1 text-sm">
                <p><span className="text-gray-500">{t('previousReading')}:</span> {bill.formData.prevReading}</p>
                <p><span className="text-gray-500">{t('currentReading')}:</span> {bill.formData.currReading}</p>
                <p><span className="text-gray-500">{t('connectionType')}:</span> {bill.formData.connectionType === 'domestic' ? t('domestic') : t('commercial')}</p>
                {bill.formData.discom && <p><span className="text-gray-500">{t('discom')}:</span> {bill.formData.discom.toUpperCase()}</p>}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default HistoryScreen;