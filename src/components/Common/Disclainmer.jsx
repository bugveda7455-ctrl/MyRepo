// src/components/Common/Disclaimer.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const Disclaimer = () => {
  const { t, language } = useLanguage();

  const getDisclaimerText = () => {
    if (language === 'hi') {
      return {
        main: "⚠️ यह एप्लिकेशन सार्वजनिक टैरिफ दरों के आधार पर अनुमानित गणना प्रदान करता है।",
        official: "आधिकारिक बिलिंग के लिए, कृपया अपने मूल UPPCL बिल को देखें।",
        independent: "यह एक स्वतंत्र उपकरण है और किसी भी सरकारी संगठन से संबद्ध नहीं है।"
      };
    } else if (language === 'hinglish') {
      return {
        main: "⚠️ Ye application public tariff rates ke aadhar par anumanit ganana pradaan karta hai.",
        official: "Official billing ke liye, kripya apne mool UPPCL bill ko dekhein.",
        independent: "Yah ek swatantra upkaran hai aur kisi bhi sarkari sangathan se sambaddh nahi hai."
      };
    }
    return {
      main: "⚠️ This app provides estimated calculations based on public tariff rates.",
      official: "For official billing, please refer to your original UPPCL bill.",
      independent: "This is an independent tool and not affiliated with any government organization."
    };
  };

  const text = getDisclaimerText();

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-3 my-3">
      <div className="flex items-start gap-2">
        <span className="text-yellow-600 text-lg">⚠️</span>
        <div className="flex-1">
          <p className="text-xs text-yellow-800 font-medium">{text.main}</p>
          <p className="text-xs text-yellow-700 mt-1">{text.official}</p>
          <p className="text-xs text-yellow-600 mt-1 italic">{text.independent}</p>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;