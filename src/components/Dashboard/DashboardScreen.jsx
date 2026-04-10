// src/components/Dashboard/DashboardScreen.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useBill } from '../../context/BillContext';
import { format } from 'date-fns';
import {
  TrendingUp, TrendingDown, Zap, DollarSign, Calendar,
  Activity, Award, Target, Leaf,
  Download, TrendingUp as TrendUp,
  TrendingDown as TrendDown, Minus, Sun,
  FileText, Printer
} from 'lucide-react';
import {
  ResponsiveContainer, PieChart as RePieChart,
  Pie, Cell, AreaChart, Area, Tooltip, CartesianGrid, XAxis, YAxis
} from 'recharts';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const DashboardScreen = () => {
  const { t } = useLanguage();
  const { billHistory, statistics, loading, reloadData } = useBill();
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('consumption');
  const [showExportOptions, setShowExportOptions] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const dashboardRef = useRef(null);

  useEffect(() => {
    reloadData();
  }, []);

  // Filter bills based on time range
  const getFilteredBills = () => {
    if (!billHistory || billHistory.length === 0) return [];
    
    const now = new Date();
    let startDate = new Date();
    
    switch(timeRange) {
      case '1month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case '3months':
        startDate.setMonth(now.getMonth() - 3);
        break;
      case '6months':
        startDate.setMonth(now.getMonth() - 6);
        break;
      case '1year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        startDate.setMonth(now.getMonth() - 6);
    }
    
    return billHistory.filter(bill => new Date(bill.timestamp) >= startDate);
  };

  const filteredBills = getFilteredBills();
  
  // Calculate trends
  const calculateTrends = () => {
    if (filteredBills.length < 2) return null;
    
    const sorted = [...filteredBills].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    
    const unitChange = last.units - first.units;
    const unitPercent = first.units > 0 ? (unitChange / first.units) * 100 : 0;
    const billChange = last.actualBill - first.actualBill;
    const billPercent = first.actualBill > 0 ? (billChange / first.actualBill) * 100 : 0;
    
    return {
      units: { change: unitChange, percent: unitPercent, trend: unitChange > 0 ? 'up' : unitChange < 0 ? 'down' : 'stable' },
      bill: { change: billChange, percent: billPercent, trend: billChange > 0 ? 'up' : billChange < 0 ? 'down' : 'stable' }
    };
  };

  const trends = calculateTrends();

  // Prepare chart data
  const getMonthlyData = () => {
    if (!filteredBills || filteredBills.length === 0) return [];
    
    const monthlyMap = new Map();
    
    filteredBills.forEach(bill => {
      const date = new Date(bill.timestamp);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      const monthName = format(date, 'MMM yyyy');
      
      if (!monthlyMap.has(monthKey)) {
        monthlyMap.set(monthKey, {
          month: monthName,
          units: 0,
          amount: 0,
          count: 0,
          fullDate: date
        });
      }
      
      const data = monthlyMap.get(monthKey);
      data.units += bill.units || 0;
      data.amount += bill.actualBill || 0;
      data.count += 1;
    });
    
    return Array.from(monthlyMap.values())
      .sort((a, b) => a.fullDate - b.fullDate);
  };

  // Prepare pie chart data
  const getStatusDistribution = () => {
    if (!filteredBills || filteredBills.length === 0) {
      return [
        { name: t('higherBills'), value: 0, color: '#ef4444' },
        { name: t('lowerBills'), value: 0, color: '#10b981' }
      ];
    }
    
    const highBills = filteredBills.filter(b => b.isHigher).length;
    const lowBills = filteredBills.filter(b => !b.isHigher).length;
    
    return [
      { name: t('higherBills'), value: highBills, color: '#ef4444' },
      { name: t('lowerBills'), value: lowBills, color: '#10b981' }
    ];
  };

  // Get best and worst months
  const getBestWorstMonths = () => {
    if (!filteredBills || filteredBills.length === 0) return { best: null, worst: null };
    
    const sorted = [...filteredBills].sort((a, b) => a.units - b.units);
    return {
      best: sorted[0],
      worst: sorted[sorted.length - 1]
    };
  };

  // Get peak usage insights
  const getPeakInsights = () => {
    if (!filteredBills || filteredBills.length === 0) {
      return {
        highBillCount: 0,
        highBillPercentage: 0,
        summerPeak: 0,
        averageBill: 0
      };
    }
    
    const highBills = filteredBills.filter(b => b.isHigher);
    const avgBill = filteredBills.length > 0 ? filteredBills.reduce((sum, b) => sum + b.actualBill, 0) / filteredBills.length : 0;
    const peakMonths = highBills.filter(b => {
      const month = new Date(b.timestamp).getMonth() + 1;
      return month >= 3 && month <= 5;
    });
    
    return {
      highBillCount: highBills.length,
      highBillPercentage: filteredBills.length > 0 ? (highBills.length / filteredBills.length) * 100 : 0,
      summerPeak: peakMonths.length,
      averageBill: avgBill
    };
  };

  const monthlyData = getMonthlyData();
  const statusData = getStatusDistribution();
  const bestWorst = getBestWorstMonths();
  const peakInsights = getPeakInsights();

  // Generate PDF
  const generatePDF = async () => {
    if (!dashboardRef.current) return;
    
    setIsGeneratingPDF(true);
    toast.loading('Generating PDF report...', { id: 'pdf-generation' });
    
    try {
      const element = dashboardRef.current;
      const cloneElement = element.cloneNode(true);
      cloneElement.style.width = '800px';
      cloneElement.style.backgroundColor = '#ffffff';
      cloneElement.style.padding = '20px';
      cloneElement.style.position = 'absolute';
      cloneElement.style.left = '-9999px';
      cloneElement.style.top = '0';
      document.body.appendChild(cloneElement);
      
      const headerDiv = document.createElement('div');
      headerDiv.innerHTML = `
        <div style="text-align: center; padding: 20px; border-bottom: 2px solid #f97316; margin-bottom: 20px;">
          <div style="font-size: 48px;">⚡</div>
          <h1 style="font-size: 24px; color: #f97316; margin: 10px 0 5px 0;">Bijli Bill Analyzer</h1>
          <p style="font-size: 12px; color: #666;">Electricity Consumption Dashboard Report</p>
          <p style="font-size: 10px; color: #999; margin-top: 5px;">Generated on: ${format(new Date(), 'dd MMMM yyyy, hh:mm a')}</p>
        </div>
      `;
      cloneElement.insertBefore(headerDiv, cloneElement.firstChild);
      
      const footerDiv = document.createElement('div');
      footerDiv.style.position = 'fixed';
      footerDiv.style.bottom = '0';
      footerDiv.style.left = '0';
      footerDiv.style.right = '0';
      footerDiv.style.textAlign = 'center';
      footerDiv.style.fontSize = '10px';
      footerDiv.style.color = '#999';
      footerDiv.style.padding = '10px';
      footerDiv.style.borderTop = '1px solid #eee';
      footerDiv.style.marginTop = '20px';
      footerDiv.innerHTML = `
        <p>Bijli Bill Analyzer - Helping you save electricity and money</p>
      `;
      cloneElement.appendChild(footerDiv);
      
      const canvas = await html2canvas(cloneElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true,
        windowWidth: cloneElement.scrollWidth,
        windowHeight: cloneElement.scrollHeight
      });
      
      document.body.removeChild(cloneElement);
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgWidth = 190;
      const pageHeight = 277;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 10, position + 10, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position + 10, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.setProperties({
        title: `Electricity Dashboard Report - ${format(new Date(), 'yyyy-MM-dd')}`,
        subject: 'Electricity Consumption Analysis',
        author: 'Bijli Bill Analyzer',
        keywords: 'electricity, bill, analysis, dashboard',
        creator: 'Bijli Bill Analyzer App'
      });
      
      pdf.save(`bijli-bill-dashboard-${format(new Date(), 'yyyy-MM-dd')}.pdf`);
      toast.success('PDF report downloaded successfully!', { id: 'pdf-generation' });
    } catch (error) {
      console.error('PDF generation error:', error);
      toast.error('Failed to generate PDF. Please try again.', { id: 'pdf-generation' });
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Export as JSON
  const exportAsJSON = () => {
    const exportData = {
      appName: "Bijli Bill Analyzer",
      generatedAt: new Date().toISOString(),
      timeRange: timeRange,
      statistics: statistics,
      trends: trends,
      monthlyData: monthlyData,
      bills: filteredBills,
      peakInsights: peakInsights,
      summary: {
        totalBills: filteredBills.length,
        totalUnits: statistics?.totalUnits || 0,
        totalAmount: statistics?.totalAmount || 0,
        averageBill: peakInsights.averageBill,
        highBillCount: peakInsights.highBillCount
      }
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bijli-bill-data-${format(new Date(), 'yyyy-MM-dd')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t('exportSuccess'));
  };

  // Export as CSV
  const exportAsCSV = () => {
    if (!filteredBills || filteredBills.length === 0) {
      toast.error('No data to export');
      return;
    }
    
    const headers = ['Date', 'Units Consumed', 'Bill Amount (₹)', 'Status', 'Per Unit Cost (₹)'];
    const rows = filteredBills.map(bill => [
      format(new Date(bill.timestamp), 'dd/MM/yyyy'),
      bill.units,
      bill.actualBill,
      bill.isHigher ? 'Higher' : 'Lower',
      bill.perUnitCost
    ]);
    
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bijli-bill-data-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV exported successfully!');
  };

  // Print dashboard
  const printDashboard = () => {
    if (!dashboardRef.current) return;
    
    const printContent = dashboardRef.current.cloneNode(true);
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Bijli Bill Analyzer - Dashboard Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            .card { border: 1px solid #ddd; border-radius: 8px; padding: 15px; margin-bottom: 15px; }
            .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
            .text-center { text-align: center; }
            .header { text-align: center; padding: 20px; border-bottom: 2px solid #f97316; margin-bottom: 20px; }
            .footer { text-align: center; padding: 10px; margin-top: 20px; border-top: 1px solid #eee; font-size: 10px; color: #999; }
          </style>
        </head>
        <body>
          <div class="header">
            <div style="font-size: 48px;">⚡</div>
            <h1 style="color: #f97316;">Bijli Bill Analyzer</h1>
            <p>Electricity Consumption Dashboard Report</p>
            <p>Generated on: ${format(new Date(), 'dd MMMM yyyy, hh:mm a')}</p>
          </div>
          ${printContent.innerHTML}
          <div class="footer">
            <p>Bijli Bill Analyzer - Helping you save electricity and money</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
    toast.success('Print dialog opened!');
  };

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto p-4 text-center">
        <div className="animate-spin text-4xl mb-4">⚡</div>
        <p className="text-gray-500">{t('loadingDashboard')}</p>
      </div>
    );
  }

  const hasData = filteredBills && filteredBills.length > 0;

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">{t('dashboard')}</h2>
          <p className="text-xs text-gray-500 mt-1">{t('yourActivityOverview')}</p>
        </div>
        <div className="relative w-full sm:w-auto">
          <button
            onClick={() => setShowExportOptions(!showExportOptions)}
            className="w-full sm:w-auto p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            title={t('exportData')}
          >
            <Download size={20} />
            <span className="sm:hidden text-sm">Export</span>
          </button>
          
          {showExportOptions && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border z-10">
              <button
                onClick={() => {
                  generatePDF();
                  setShowExportOptions(false);
                }}
                disabled={isGeneratingPDF}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 rounded-t-xl flex items-center gap-2"
              >
                <FileText size={16} />
                {isGeneratingPDF ? 'Generating PDF...' : 'Download as PDF'}
              </button>
              <button
                onClick={() => {
                  printDashboard();
                  setShowExportOptions(false);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              >
                <Printer size={16} />
                Print Dashboard
              </button>
              <button
                onClick={() => {
                  exportAsJSON();
                  setShowExportOptions(false);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              >
                <Download size={16} />
                Export as JSON
              </button>
              <button
                onClick={() => {
                  exportAsCSV();
                  setShowExportOptions(false);
                }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 rounded-b-xl flex items-center gap-2"
              >
                <FileText size={16} />
                Export as CSV
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Dashboard Content */}
      <div ref={dashboardRef} className="dashboard-content">
        {/* Time Range Selector */}
        <div className="flex flex-wrap gap-2 mb-4">
          {['1month', '3months', '6months', '1year'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm whitespace-nowrap transition-all flex-1 sm:flex-none ${
                timeRange === range
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t(range)}
            </button>
          ))}
        </div>

        {!hasData ? (
          <div className="card text-center py-10">
            <div className="text-6xl mb-3">📊</div>
            <p className="text-gray-500">No bill data available</p>
            <p className="text-xs text-gray-400 mt-2">Analyze your first bill to see dashboard insights</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm"
            >
              Go to Home
            </button>
          </div>
        ) : (
          <>
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <Zap size={20} className="opacity-80" />
                  <span className="text-xs opacity-80">{t('total')}</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold">{statistics?.totalUnits || 0}</p>
                <p className="text-xs opacity-80">{t('unitsConsumed')}</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign size={20} className="opacity-80" />
                  <span className="text-xs opacity-80">{t('total')}</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold">₹{statistics?.totalAmount?.toLocaleString() || 0}</p>
                <p className="text-xs opacity-80">{t('amount')}</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <Calendar size={20} className="opacity-80" />
                  <span className="text-xs opacity-80">{t('totalBills')}</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold">{filteredBills.length}</p>
                <p className="text-xs opacity-80">Total Bills</p>
              </div>
              
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-4 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <Activity size={20} className="opacity-80" />
                  <span className="text-xs opacity-80">{t('avgMonthly')}</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold">
                  {Math.round(monthlyData.reduce((sum, m) => sum + m.units, 0) / (monthlyData.length || 1))}
                </p>
                <p className="text-xs opacity-80">{t('units')}</p>
              </div>
            </div>

            {/* Trend Indicators */}
            {trends && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="card p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-gray-500">{t('consumptionTrend')}</p>
                    {trends.units.trend === 'up' && <TrendUp size={14} className="text-red-500" />}
                    {trends.units.trend === 'down' && <TrendDown size={14} className="text-green-500" />}
                    {trends.units.trend === 'stable' && <Minus size={14} className="text-yellow-500" />}
                  </div>
                  <p className={`text-lg font-bold ${
                    trends.units.trend === 'up' ? 'text-red-600' : 
                    trends.units.trend === 'down' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {trends.units.percent > 0 ? '+' : ''}{Math.round(trends.units.percent)}%
                  </p>
                  <p className="text-xs text-gray-500">{t('vsPreviousPeriod')}</p>
                </div>
                
                <div className="card p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-gray-500">{t('billTrend')}</p>
                    {trends.bill.trend === 'up' && <TrendUp size={14} className="text-red-500" />}
                    {trends.bill.trend === 'down' && <TrendDown size={14} className="text-green-500" />}
                    {trends.bill.trend === 'stable' && <Minus size={14} className="text-yellow-500" />}
                  </div>
                  <p className={`text-lg font-bold ${
                    trends.bill.trend === 'up' ? 'text-red-600' : 
                    trends.bill.trend === 'down' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {trends.bill.percent > 0 ? '+' : ''}{Math.round(trends.bill.percent)}%
                  </p>
                  <p className="text-xs text-gray-500">{t('vsPreviousPeriod')}</p>
                </div>
              </div>
            )}

            {/* Monthly Trend Chart */}
            {monthlyData.length > 0 && (
              <div className="card mb-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
                  <h3 className="font-bold text-lg">{t('monthlyTrend')}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedMetric('consumption')}
                      className={`px-3 py-1 text-xs rounded ${
                        selectedMetric === 'consumption' ? 'bg-orange-500 text-white' : 'bg-gray-100'
                      }`}
                    >
                      {t('units')}
                    </button>
                    <button
                      onClick={() => setSelectedMetric('amount')}
                      className={`px-3 py-1 text-xs rounded ${
                        selectedMetric === 'amount' ? 'bg-orange-500 text-white' : 'bg-gray-100'
                      }`}
                    >
                      {t('amount')}
                    </button>
                  </div>
                </div>
                <div className="h-48 sm:h-56 md:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" fontSize={10} tick={{ fontSize: 10 }} />
                      <YAxis fontSize={10} tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey={selectedMetric === 'consumption' ? 'units' : 'amount'}
                        stroke="#f97316"
                        fill="#fed7aa"
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Best/Worst Months */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div className="card p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Award size={16} className="text-yellow-500" />
                  <p className="text-xs text-gray-500">{t('bestMonth')}</p>
                </div>
                {bestWorst.best && (
                  <>
                    <p className="text-lg font-bold">{bestWorst.best.units} {t('units')}</p>
                    <p className="text-xs text-gray-500">{format(new Date(bestWorst.best.timestamp), 'MMM yyyy')}</p>
                  </>
                )}
              </div>
              
              <div className="card p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Target size={16} className="text-red-500" />
                  <p className="text-xs text-gray-500">{t('worstMonth')}</p>
                </div>
                {bestWorst.worst && (
                  <>
                    <p className="text-lg font-bold">{bestWorst.worst.units} {t('units')}</p>
                    <p className="text-xs text-gray-500">{format(new Date(bestWorst.worst.timestamp), 'MMM yyyy')}</p>
                  </>
                )}
              </div>
            </div>

            {/* Status Distribution Pie Chart */}
            <div className="card mb-4">
              <h3 className="font-bold text-lg mb-3">{t('billDistribution')}</h3>
              <div className="h-48 sm:h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Peak Insights */}
            <div className="card mb-4">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <Sun size={18} className="text-orange-500" />
                {t('peakInsights')}
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{t('highBillsCount')}</span>
                  <span className="font-bold">{peakInsights.highBillCount} / {filteredBills.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{t('summerPeakMonths')}</span>
                  <span className="font-bold">{peakInsights.summerPeak}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{t('averageBillAmount')}</span>
                  <span className="font-bold">₹{Math.round(peakInsights.averageBill).toLocaleString()}</span>
                </div>
                <div className="mt-2">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-yellow-400 to-orange-500"
                      style={{ width: `${peakInsights.highBillPercentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {peakInsights.highBillPercentage.toFixed(0)}% {t('billsAreHigher')}
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card mb-4">
              <h3 className="font-bold text-lg mb-3">{t('recentActivity')}</h3>
              <div className="space-y-3">
                {filteredBills.slice(0, 5).map((bill) => (
                  <div key={bill.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        bill.isHigher ? 'bg-red-100' : 'bg-green-100'
                      }`}>
                        {bill.isHigher ? <TrendUp size={14} className="text-red-600" /> : <TrendDown size={14} className="text-green-600" />}
                      </div>
                      <div>
                        <p className="font-medium">₹{bill.actualBill?.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">{bill.units} {t('units')}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">{format(new Date(bill.timestamp), 'dd MMM')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Savings Tips */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Leaf size={20} className="text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">{t('energySavingTips')}</h4>
                  <p className="text-sm text-gray-600">
                    {trends?.units.trend === 'up' 
                      ? t('tipReduceConsumption')
                      : trends?.units.trend === 'down'
                      ? t('tipKeepImproving')
                      : t('tipMaintainEfficiency')}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardScreen;