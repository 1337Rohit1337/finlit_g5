import React from 'react';
import { Shield, AlertTriangle } from 'lucide-react';

export const CurrencyNote = ({
  currency,
  isSelected = false,
  isInspecting = false,
  onClick,
  onInspect,
  size = 'medium'
}) => {
  const sizeClasses = {
    small: 'w-16 h-10',
    medium: 'w-24 h-15',
    large: 'w-32 h-20'
  };

  const textSize = {
    small: 'text-xs',
    medium: 'text-sm',
    large: 'text-base'
  };

  return (
    <div className="relative group">
      <div
        className={`
          ${sizeClasses[size]} ${textSize[size]}
          border-2 rounded-lg cursor-pointer transition-all duration-200
          flex flex-col items-center justify-center font-bold text-white
          ${isSelected ? 'ring-4 ring-blue-400 scale-105' : ''}
          ${currency.type === 'note' ? 'shadow-lg' : 'rounded-full shadow-md'}
          hover:scale-105 hover:shadow-xl
        `}
        style={{ backgroundColor: currency.color }}
        onClick={onClick}
      >
        <div className="text-center">
          <div className="text-xs opacity-75">₹</div>
          <div className="font-extrabold">{currency.denomination}</div>
        </div>
        
        {/* Authenticity indicator */}
        <div className="absolute -top-1 -right-1">
          {currency.isAuthentic ? (
            <Shield className="w-4 h-4 text-green-400 bg-white rounded-full p-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-red-500 bg-white rounded-full p-0.5" />
          )}
        </div>
        
        {/* Security features tooltip */}
        {currency.securityFeatures.length > 0 && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <div className="bg-black text-white text-xs p-2 rounded-lg shadow-lg whitespace-nowrap">
              <div className="font-semibold mb-1">Security Features:</div>
              {currency.securityFeatures.map((feature, index) => (
                <div key={index} className="text-xs">• {feature}</div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {onInspect && currency.type === 'note' && (
        <button
          onClick={onInspect}
          className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-blue-500 hover:bg-blue-600 text-white text-xs px-2 py-1 rounded-full transition-colors duration-200"
        >
          🔍 Inspect
        </button>
      )}
    </div>
  );
};
