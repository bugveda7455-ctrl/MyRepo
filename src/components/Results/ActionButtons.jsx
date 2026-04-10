// src/components/Results/ActionButtons.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Download, Save, Camera, Share2, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ActionButtons = ({ onSave, analysis, isSaved, isDuplicate }) => {
  const { t } = useLanguage();
  
  const handleDownloadPDF = () => {
    toast.success('PDF report generation coming soon!', {
      icon: '📄',
      duration: 3000,
    });
  };
  
  const handleShare = () => {
    const text = `My electricity bill analysis: ${analysis.units} units, ₹${analysis.actualBill} bill. ${analysis.isHigher ? 'Bill is higher than expected!' : 'Bill looks correct!'}`;
    if (navigator.share) {
      navigator.share({
        title: 'Electricity Bill Analysis',
        text: text,
      }).catch(() => {
        toast.success('Copied to clipboard!');
      });
    } else {
      navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!', {
        icon: '📋',
        duration: 2000,
      });
    }
  };
  
  const handleUploadBill = () => {
    toast.success('Bill upload feature coming soon! You will be able to scan and analyze bills automatically.', {
      icon: '📸',
      duration: 4000,
    });
  };
  
  const handleSaveClick = () => {
    if (isDuplicate) {
      toast.info('This bill is already in your history', { icon: 'ℹ️' });
      return;
    }
    if (isSaved) {
      toast.info('Bill already saved!', { icon: '✅' });
      return;
    }
    onSave();
  };
  
  const actions = [
    { 
      icon: Download, 
      label: t('downloadPDF'), 
      onClick: handleDownloadPDF, 
      color: 'bg-blue-50 text-blue-600 hover:bg-blue-100' 
    },
    { 
      icon: isSaved ? CheckCircle : Save, 
      label: isSaved ? t('saved') : t('saveHistory'), 
      onClick: handleSaveClick, 
      color: isSaved ? 'bg-green-50 text-green-600' : 'bg-green-50 text-green-600 hover:bg-green-100',
      disabled: isSaved || isDuplicate
    },
    { 
      icon: Camera, 
      label: t('uploadBill'), 
      onClick: handleUploadBill, 
      color: 'bg-purple-50 text-purple-600 hover:bg-purple-100' 
    },
    { 
      icon: Share2, 
      label: 'Share', 
      onClick: handleShare, 
      color: 'bg-gray-50 text-gray-600 hover:bg-gray-100' 
    },
  ];
  
  return (
    <div className="grid grid-cols-2 gap-3 mb-5">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={action.onClick}
          disabled={action.disabled}
          className={`${action.color} rounded-xl p-3 flex flex-col items-center gap-1 transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          <action.icon size={20} />
          <span className="text-xs font-medium">{action.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ActionButtons;