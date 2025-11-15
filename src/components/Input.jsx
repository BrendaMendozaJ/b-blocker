import React, { useState } from 'react';

const Input = ({ 
  label, 
  type = 'text', 
  name,
  value, 
  onChange, 
  placeholder = '',
  error = '',
  disabled = false,
  maxLength,
  icon: Icon
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="mb-6">
      {label && (
        <label className="block text-secondary-700 font-semibold mb-3 text-sm uppercase tracking-wide">
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-200 ${
            isFocused ? 'text-primary-600' : error ? 'text-danger-500' : 'text-secondary-400'
          }`}>
            <Icon size={20} />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm ${
            Icon ? 'pl-12' : ''
          } ${
            error 
              ? 'border-danger-300 focus:border-danger-500 focus:ring-4 focus:ring-danger-100' 
              : isFocused
              ? 'border-primary-500 focus:border-primary-600 focus:ring-4 focus:ring-primary-100'
              : 'border-secondary-200 hover:border-secondary-300'
          } ${
            disabled ? 'bg-secondary-100 cursor-not-allowed opacity-60' : 'hover:shadow-md focus:shadow-lg'
          } text-secondary-900 placeholder-secondary-400 font-medium`}
        />
        
        {/* Indicador de caracteres restantes */}
        {maxLength && value && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <span className={`text-xs font-medium ${
              value.length >= maxLength ? 'text-danger-500' : 'text-secondary-400'
            }`}>
              {value.length}/{maxLength}
            </span>
          </div>
        )}
      </div>
      
      {error && (
        <div className="flex items-center mt-2 text-danger-600">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}
    </div>
  );
};

export default Input;