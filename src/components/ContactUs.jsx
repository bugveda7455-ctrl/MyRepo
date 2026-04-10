// src/components/ContactUs.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle, MessageCircle, Twitter, Facebook, Linkedin, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ContactUs = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate email sending
    setTimeout(() => {
      console.log('Contact form submitted:', formData);
      toast.success(t('messageSent'));
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
      
      // Reset submitted status after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Mail size={22} />,
      title: t('emailUs'),
      details: ["support@bijlianalyzer.com", "BugVeda7455.com"],
      link: "mailto:support@bijlianalyzer.com",
      color: "bg-blue-50 text-blue-600",
      hoverColor: "hover:bg-blue-100"
    },
    {
      icon: <Phone size={22} />,
      title: t('callUs'),
      details: ["+91-1800-180-1111", "1912 (Toll Free)"],
      link: "tel:18001801111",
      color: "bg-green-50 text-green-600",
      hoverColor: "hover:bg-green-100"
    },
    {
      icon: <MapPin size={22} />,
      title: t('visitUs'),
      details: ["Uttar Pradesh, India", "Working Hours: 9 AM - 6 PM"],
      color: "bg-orange-50 text-orange-600",
      hoverColor: "hover:bg-orange-100"
    },
    {
      icon: <Clock size={22} />,
      title: t('supportHours'),
      details: [
        language === 'hi' ? "सोमवार - शुक्रवार: सुबह 9 बजे - रात 8 बजे" :
        language === 'hinglish' ? "Monday - Friday: 9 AM - 8 PM" :
        "Monday - Friday: 9 AM - 8 PM",
        language === 'hi' ? "शनिवार: सुबह 10 बजे - शाम 5 बजे" :
        language === 'hinglish' ? "Saturday: 10 AM - 5 PM" :
        "Saturday: 10 AM - 5 PM",
        language === 'hi' ? "रविवार: बंद" :
        language === 'hinglish' ? "Sunday: Band" :
        "Sunday: Closed"
      ],
      color: "bg-purple-50 text-purple-600",
      hoverColor: "hover:bg-purple-100"
    }
  ];

  const faqs = [
    {
      question: t('responseTime'),
      answer: t('responseTimeAnswer')
    },
    {
      question: t('dataSecure'),
      answer: t('dataSecureAnswer')
    },
    {
      question: t('dataDeletion'),
      answer: t('dataDeletionAnswer')
    },
    {
      question: t('phoneSupport'),
      answer: t('phoneSupportAnswer')
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24"
    >
      {/* Header Section */}
      <div className="text-center mb-8 sm:mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4"
        >
          <MessageCircle size={32} className="text-orange-600" />
        </motion.div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          {t('contactTitle')}
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto">
          {t('contactSubtitle')}
        </p>
      </div>

      {/* Contact Info and Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 space-y-4">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`${info.color} ${info.hoverColor} rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 transform transition-transform group-hover:scale-110">{info.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-sm text-gray-600">{detail}</p>
                  ))}
                  {info.link && (
                    <a 
                      href={info.link}
                      className="inline-block mt-2 text-sm font-semibold text-gray-700 hover:text-gray-900 transition"
                    >
                      {language === 'hi' ? 'संपर्क करें →' : language === 'hinglish' ? 'Contact karein →' : 'Contact →'}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-50 rounded-2xl p-5 hover:shadow-md transition"
          >
            <h3 className="font-bold text-gray-800 mb-3">{t('followUs')}</h3>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition transform hover:scale-110">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition transform hover:scale-110">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition transform hover:scale-110">
                <Linkedin size={18} />
              </a>
              <a href="https://wa.me/911912" className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition transform hover:scale-110">
                <MessageCircle size={18} />
              </a>
            </div>
          </motion.div>

          {/* Emergency Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-5 border border-red-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertCircle size={20} className="text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-red-700 mb-1">
                  {language === 'hi' ? 'आपातकालीन हेल्पलाइन' : language === 'hinglish' ? 'Emergency Helpline' : 'Emergency Helpline'}
                </h3>
                <p className="text-sm text-red-600">1912 | 1800-180-1111</p>
                <p className="text-xs text-gray-500 mt-1">
                  {language === 'hi' ? '24x7 उपलब्ध' : language === 'hinglish' ? '24x7 available' : '24x7 Available'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">{t('sendMessage')}</h2>
            
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-green-50 border border-green-200 rounded-xl p-6 text-center"
              >
                <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
                <h3 className="font-bold text-xl text-green-700 mb-2">{t('messageSent')}</h3>
                <p className="text-green-600">{t('thankYouContact')}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('yourName')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                      placeholder={language === 'hi' ? 'अपना नाम दर्ज करें' : language === 'hinglish' ? 'Apna naam daalein' : 'Enter your name'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('emailAddress')} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('subject')} *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                    placeholder={language === 'hi' ? 'विषय क्या है?' : language === 'hinglish' ? 'Vishay kya hai?' : 'What is this regarding?'}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('message')} *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none transition"
                    placeholder={language === 'hi' ? 'कृपया अपना प्रश्न या समस्या लिखें...' : language === 'hinglish' ? 'Kripya apna sawal ya samasya likhein...' : 'Please describe your question or concern...'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {language === 'hi' ? 'भेजा जा रहा...' : language === 'hinglish' ? 'Bheja ja raha...' : 'Sending...'}
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      {t('sendButton')}
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  {language === 'hi' ? 'इस फॉर्म को जमा करके, आप हमारी गोपनीयता नीति से सहमत होते हैं। हम आपकी जानकारी कभी साझा नहीं करेंगे।' : language === 'hinglish' ? 'Is form ko submit karke, aap hamari privacy policy se sehmat hote hain. Hum aapki jaankari kabhi share nahi karenge.' : 'By submitting this form, you agree to our privacy policy. We\'ll never share your information.'}
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-12 p-6 bg-gray-50 rounded-2xl"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <HelpCircle size={24} className="text-orange-500" />
          <h3 className="font-bold text-xl text-center">{t('faqTitle')}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <p className="font-semibold text-gray-800 flex items-start gap-2">
                <span className="text-orange-500">•</span>
                {faq.question}
              </p>
              <p className="text-sm text-gray-600 mt-2 pl-4">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8"
      >
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-bold text-lg mb-3 text-center">
            {language === 'hi' ? 'हमारा स्थान' : language === 'hinglish' ? 'Hamara Sthaan' : 'Our Location'}
          </h3>
          <div className="bg-gray-200 rounded-xl h-48 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={32} className="text-orange-500 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">
                {language === 'hi' ? 'उत्तर प्रदेश, भारत' : language === 'hinglish' ? 'Uttar Pradesh, India' : 'Uttar Pradesh, India'}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {language === 'hi' ? 'नक्शा जल्द आ रहा है' : language === 'hinglish' ? 'Map jald aa raha hai' : 'Map coming soon'}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}; 

export default ContactUs;