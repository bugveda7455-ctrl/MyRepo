import React from 'react';
import { AlertCircle } from 'lucide-react';

const FormInput = ({ label, type, value, onChange, placeholder, icon, error, required }) => {
  return (
    <div className="w-full">
      <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-base sm:text-lg">
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full p-2.5 sm:p-3 rounded-xl border-2 transition-all duration-200 ${
            error 
              ? 'border-red-500 focus:border-red-500 bg-red-50' 
              : 'border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200'
          } ${icon ? 'pl-8 sm:pl-10' : 'pl-3 sm:pl-4'}`}
          required={required}
        />
        {error && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <AlertCircle size={16} className="text-red-500" />
          </div>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
};

export default FormInput;