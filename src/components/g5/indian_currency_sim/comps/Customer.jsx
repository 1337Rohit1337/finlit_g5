import React, { useEffect, useState } from 'react';
import { CurrencyNote } from './CurrencyNote';
import { Timer, User } from 'lucide-react';

export const Customer = ({ customer, onPatienceChange }) => {
  const [currentPatience, setCurrentPatience] = useState(customer.patience);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPatience(prev => {
        const newPatience = Math.max(0, prev - 1);
        onPatienceChange(newPatience);
        return newPatience;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onPatienceChange]);

  const patiencePercentage = (currentPatience / customer.maxPatience) * 100;
  const patienceColor = patiencePercentage > 60 
    ? 'bg-green-500' 
    : patiencePercentage > 30 
      ? 'bg-yellow-500' 
      : 'bg-red-500';

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-purple-200">
      {/* Customer Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-2xl">
            {customer.avatar}
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{customer.name}</h3>
            <p className="text-gray-600 text-sm flex items-center">
              <User className="w-4 h-4 mr-1" />
              Customer
            </p>
          </div>
        </div>
        
        {/* Patience Timer */}
        <div className="flex items-center space-x-2">
          <Timer className="w-5 h-5 text-gray-600" />
          <div className="w-24 bg-gray-200 rounded-full h-3">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${patienceColor}`}
              style={{ width: `${patiencePercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Item and Price */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">{customer.item.icon}</div>
            <div>
              <h4 className="font-semibold text-gray-800">{customer.item.name}</h4>
              <p className="text-2xl font-bold text-green-600">₹{customer.item.price}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-700 flex items-center">
          💰 Payment Given:
        </h4>
        <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl">
          {customer.currencies.map((currency, index) => (
            <CurrencyNote 
              key={index} 
              currency={currency} 
              size="small"
            />
          ))}
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-blue-600">
            Total: ₹{customer.paymentAmount}
          </p>
        </div>
      </div>
    </div>
  );
};
