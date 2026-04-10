// src/components/HelplineModal.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { X, Phone, HelpCircle, AlertTriangle, Clock, CheckCircle, ExternalLink, MessageCircle, MapPin, FileText, TrendingUp, Zap, DollarSign, Building2, Globe } from 'lucide-react';

export const HelplineModal = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [selectedDiscom, setSelectedDiscom] = useState('uppcl');

  if (!isOpen) return null;

  const discoms = {
    uppcl: {
      name: "UPPCL",
      fullName: "Uttar Pradesh Power Corporation Limited",
      helpline: "1912",
      alternateHelpline: "1800-180-1111",
      website: "https://www.uppcl.org",
      whatsapp: "https://wa.me/911912",
      offices: ["Lucknow", "Kanpur", "Agra", "Varanasi", "Ghaziabad", "Noida", "Meerut"],
      color: "from-orange-500 to-red-500"
    },
    dvvnl: {
      name: "DVVNL",
      fullName: "Dakshinanchal Vidyut Vitran Nigam Ltd",
      helpline: "1912",
      alternateHelpline: "1800-180-1112",
      website: "https://www.dvvnl.org",
      whatsapp: "https://wa.me/911912",
      offices: ["Agra", "Aligarh", "Mathura", "Firozabad", "Mainpuri", "Etah", "Kasganj"],
      color: "from-blue-500 to-cyan-500"
    },
    pvvnl: {
      name: "PVVNL",
      fullName: "Paschimanchal Vidyut Vitran Nigam Ltd",
      helpline: "1912",
      alternateHelpline: "1800-180-1113",
      website: "https://www.pvvnl.org",
      whatsapp: "https://wa.me/911912",
      offices: ["Meerut", "Saharanpur", "Muzaffarnagar", "Bijnor", "Shamli", "Bagpat", "Ghaziabad"],
      color: "from-green-500 to-teal-500"
    },
    mvvnl: {
      name: "MVVNL",
      fullName: "Madhyanchal Vidyut Vitran Nigam Ltd",
      helpline: "1912",
      alternateHelpline: "1800-180-1114",
      website: "https://www.mvvnl.org",
      whatsapp: "https://wa.me/911912",
      offices: ["Lucknow", "Hardoi", "Sitapur", "Lakhimpur Kheri", "Raebareli", "Unnao"],
      color: "from-purple-500 to-pink-500"
    },
    puvvnl: {
      name: "PUVVNL",
      fullName: "Purvanchal Vidyut Vitran Nigam Ltd",
      helpline: "1912",
      alternateHelpline: "1800-180-1115",
      website: "https://www.puvvnl.org",
      whatsapp: "https://wa.me/911912",
      offices: ["Varanasi", "Gorakhpur", "Allahabad", "Azamgarh", "Ballia", "Mau", "Ghazipur"],
      color: "from-indigo-500 to-purple-500"
    }
  };

  const currentDiscom = discoms[selectedDiscom];

  const complaintTypes = {
    noElectricity: {
      icon: <AlertTriangle className="text-red-500" size={24} />,
      title: t('noElectricity'),
      urgency: "high",
      steps: [
        t('noPowerStep1'),
        t('noPowerStep2'),
        t('noPowerStep3'),
        t('noPowerStep4'),
        t('noPowerStep5')
      ]
    },
    billRevision: {
      icon: <FileText className="text-blue-500" size={24} />,
      title: t('billRevision'),
      urgency: "medium",
      steps: [
        t('billRevisionStep1'),
        t('billRevisionStep2'),
        t('billRevisionStep3'),
        t('billRevisionStep4'),
        t('billRevisionStep5')
      ]
    },
    highBill: {
      icon: <TrendingUp className="text-orange-500" size={24} />,
      title: t('highBill'),
      urgency: "medium",
      steps: [
        t('highBillStep1'),
        t('highBillStep2'),
        t('highBillStep3'),
        t('highBillStep4'),
        t('highBillStep5')
      ]
    },
    meterProblem: {
      icon: <AlertTriangle className="text-yellow-500" size={24} />,
      title: t('meterProblem'),
      urgency: "high",
      steps: [
        t('meterStep1'),
        t('meterStep2'),
        t('meterStep3'),
        t('meterStep4'),
        t('meterStep5')
      ]
    },
    newConnection: {
      icon: <Zap className="text-green-500" size={24} />,
      title: t('newConnection'),
      urgency: "low",
      steps: [
        t('newConnectionStep1'),
        t('newConnectionStep2'),
        t('newConnectionStep3'),
        t('newConnectionStep4'),
        t('newConnectionStep5')
      ]
    },
    paymentIssue: {
      icon: <DollarSign className="text-purple-500" size={24} />,
      title: t('paymentIssue'),
      urgency: "medium",
      steps: [
        t('paymentStep1'),
        t('paymentStep2'),
        t('paymentStep3'),
        t('paymentStep4'),
        t('paymentStep5')
      ]
    }
  };

  const getUrgencyColor = (urgency) => {
    switch(urgency) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getUrgencyText = (urgency) => {
    switch(urgency) {
      case 'high': return t('urgent');
      case 'medium': return t('medium');
      default: return t('normal');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative bg-white rounded-2xl w-full max-w-md sm:max-w-lg md:max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className={`sticky top-0 bg-gradient-to-r ${currentDiscom.color} text-white p-4 sm:p-5 rounded-t-2xl z-10`}>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/80 hover:text-white"
          >
            <X size={22} />
          </button>
          <div className="flex items-center gap-3">
            <Phone size={28} />
            <div>
              <h2 className="text-lg sm:text-xl font-bold">{t('support')}</h2>
              <p className="text-xs sm:text-sm opacity-90">{t('24x7Support')}</p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4 sm:space-y-5">
          {/* DISCOM Selector */}
          <div className="bg-gray-50 rounded-xl p-3">
            <label className="flex items-center gap-2 text-sm font-semibold mb-2">
              <Building2 size={16} className="text-orange-500" />
              Select Your Electricity Board
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(discoms).map(([key, discom]) => (
                <button
                  key={key}
                  onClick={() => setSelectedDiscom(key)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedDiscom === key
                      ? `bg-gradient-to-r ${discom.color} text-white shadow-md`
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'
                  }`}
                >
                  {discom.name}
                </button>
              ))}
            </div>
          </div>

          {/* Emergency Helpline Banner */}
          <div className={`bg-gradient-to-r ${currentDiscom.color} rounded-xl p-4 text-white`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Phone size={24} />
              <div className="flex-1">
                <h3 className="font-bold">{currentDiscom.fullName}</h3>
                <p className="text-xs opacity-90">Emergency Helpline</p>
                <div className="flex flex-wrap gap-3 mt-2">
                  <span className="text-xl font-bold">{currentDiscom.helpline}</span>
                  <span>|</span>
                  <span className="text-lg font-semibold">{currentDiscom.alternateHelpline}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Complaint Categories */}
          <div>
            <h3 className="font-bold text-base sm:text-lg mb-3 flex items-center gap-2">
              <HelpCircle size={20} className="text-orange-500" />
              {t('complaintCategories')}
            </h3>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {Object.entries(complaintTypes).map(([key, complaint]) => (
                <button
                  key={key}
                  onClick={() => setSelectedComplaint(selectedComplaint === key ? null : key)}
                  className={`p-3 rounded-xl border-2 transition-all text-left ${
                    selectedComplaint === key
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/50'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {complaint.icon}
                    <span className="font-semibold text-xs sm:text-sm">{complaint.title}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getUrgencyColor(complaint.urgency)}`}>
                    {getUrgencyText(complaint.urgency)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Complaint Details */}
          {selectedComplaint && complaintTypes[selectedComplaint] && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-2">
                <h4 className="font-bold text-orange-600">
                  {complaintTypes[selectedComplaint].title}
                </h4>
                <a 
                  href={`tel:${currentDiscom.helpline}`}
                  className="px-3 py-1 bg-orange-500 text-white rounded-lg text-sm flex items-center gap-1"
                >
                  <Phone size={14} /> Call {currentDiscom.helpline}
                </a>
              </div>

              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-sm font-semibold mb-2">{t('helplineNumbers')}</p>
                <div className="flex flex-wrap gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Toll Free</p>
                    <p className="text-lg font-bold text-orange-600">{currentDiscom.helpline}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Alternate</p>
                    <p className="text-lg font-bold text-orange-600">{currentDiscom.alternateHelpline}</p>
                  </div>
                </div>
              </div>

              <h5 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle size={16} className="text-green-600" />
                {t('stepsToResolve')}
              </h5>
              <div className="space-y-2">
                {complaintTypes[selectedComplaint].steps.map((step, idx) => (
                  <div key={idx} className="flex gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-gray-700">{step}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-2 border-t flex flex-wrap gap-2">
                <a 
                  href={currentDiscom.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-sm bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition"
                >
                  <ExternalLink size={14} className="inline mr-1" />
                  {t('onlinePortal')}
                </a>
                <a 
                  href={currentDiscom.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-sm bg-green-50 text-green-600 py-2 rounded-lg hover:bg-green-100 transition"
                >
                  <MessageCircle size={14} className="inline mr-1" />
                  {t('whatsappSupport')}
                </a>
              </div>
            </motion.div>
          )}

          {/* Important Information */}
          <div className="bg-blue-50 rounded-xl p-3">
            <div className="flex items-start gap-2">
              <Clock size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-blue-800">{t('importantInfo')}</p>
                <ul className="text-xs text-blue-700 mt-1 space-y-1">
                  <li>• {t('complaintTimeline')}</li>
                  <li>• {t('documentsRequired')}</li>
                  <li>• {t('followUpInfo')}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Office Locations */}
          <div className="bg-gray-50 rounded-xl p-3">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-gray-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold">{t('officeLocations')}</p>
                <p className="text-xs text-gray-600 mt-1">Major Offices in:</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {currentDiscom.offices.map((office, idx) => (
                    <span key={idx} className="text-xs bg-white px-2 py-0.5 rounded-full shadow-sm">
                      {office}
                    </span>
                  ))}
                </div>
                <button className="mt-2 text-orange-600 text-xs font-semibold flex items-center gap-1">
                  <Globe size={12} /> {t('findNearestOffice')} →
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}; 