import React, { useState } from 'react';

import { CurrencyNote } from './CurrencyNote';
import { generateOptimalChange,calculateTotalAmount } from '../gameLogic';
import { INDIAN_DENOMINATIONS } from '../data/currencyData';
import { Calculator, CheckCircle, XCircle } from 'lucide-react';

export const CashRegister = ({ changeAmount, onChangeGiven, isActive }) => {
  const [selectedChange, setSelectedChange] = useState([]);
  const [availableCash, setAvailableCash] = useState(() => {
    // Generate available cash in register
    const cash = [];
    INDIAN_DENOMINATIONS.forEach(denom => {
      // Add multiple notes/coins of each denomination
      const count = Math.floor(Math.random() * 5) + 3;
      for (let i = 0; i < count; i++) {
        cash.push({
          denomination: denom.value,
          type: denom.type,
          color: denom.color,
          isAuthentic: true,
          securityFeatures: []
        });
      }
    });
    return cash.sort((a, b) => b.denomination - a.denomination);
  });

  const currentChangeTotal = calculateTotalAmount(selectedChange);
  const optimalChange = generateOptimalChange(changeAmount);

  const handleCurrencySelect = (currency, index) => {
    if (!isActive) return;

    const newAvailable = [...availableCash];
    const newSelected = [...selectedChange];

    newSelected.push(currency);
    newAvailable.splice(index, 1);

    setSelectedChange(newSelected);
    setAvailableCash(newAvailable);
  };

  const handleSelectedRemove = (index) => {
    if (!isActive) return;

    const newSelected = [...selectedChange];
    const newAvailable = [...availableCash];

    const currency = newSelected[index];
    newSelected.splice(index, 1);
    newAvailable.push(currency);
    newAvailable.sort((a, b) => b.denomination - a.denomination);

    setSelectedChange(newSelected);
    setAvailableCash(newAvailable);
  };

  const handleConfirmChange = () => {
    if (!isActive) return;

    const isCorrect = currentChangeTotal === changeAmount;
    onChangeGiven(selectedChange, isCorrect);
    setSelectedChange([]);
  };

  const handleOptimalSolution = () => {
    if (!isActive) return;

    const optimal = generateOptimalChange(changeAmount);
    const newAvailable = [...availableCash];
    const newSelected = [];

    optimal.forEach(optCurrency => {
      const index = newAvailable.findIndex(
        curr => curr.denomination === optCurrency.denomination
      );
      if (index !== -1) {
        newSelected.push(newAvailable[index]);
        newAvailable.splice(index, 1);
      }
    });

    setSelectedChange(newSelected);
    setAvailableCash(newAvailable);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-green-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 flex items-center">
          <Calculator className="w-6 h-6 mr-2 text-green-600" />
          Cash Register
        </h3>

        <div className="text-right">
          <p className="text-sm text-gray-600">Change Required:</p>
          <p className="text-2xl font-bold text-red-600">₹{changeAmount}</p>
        </div>
      </div>

      {/* Selected Change */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2">Selected Change:</h4>
        <div className="min-h-16 p-3 bg-blue-50 rounded-xl border-2 border-dashed border-blue-200">
          {selectedChange.length === 0 ? (
            <p className="text-gray-500 text-center py-2">
              Click on currency below to add to change
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {selectedChange.map((currency, index) => (
                <div key={index} onClick={() => handleSelectedRemove(index)}>
                  <CurrencyNote currency={currency} size="small" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-between items-center mt-2">
          <p
            className={`font-bold ${
              currentChangeTotal === changeAmount
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            Selected Total: ₹{currentChangeTotal}
          </p>

          {currentChangeTotal === changeAmount ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : currentChangeTotal > changeAmount ? (
            <div className="flex items-center text-red-500">
              <XCircle className="w-6 h-6 mr-1" />
              <span className="text-sm">Too much!</span>
            </div>
          ) : (
            <div className="flex items-center text-yellow-500">
              <span className="text-sm">
                ₹{changeAmount - currentChangeTotal} more needed
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Available Cash */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2">Available Cash:</h4>
        <div className="grid grid-cols-6 gap-2 p-3 bg-gray-50 rounded-xl max-h-32 overflow-y-auto">
          {availableCash.map((currency, index) => (
            <div key={index} onClick={() => handleCurrencySelect(currency, index)}>
              <CurrencyNote currency={currency} size="small" />
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleConfirmChange}
          disabled={!isActive || selectedChange.length === 0}
          className={`
            flex-1 py-3 px-4 rounded-xl font-bold text-white transition-all duration-200
            ${
              isActive && selectedChange.length > 0
                ? 'bg-green-500 hover:bg-green-600 transform hover:scale-105'
                : 'bg-gray-400 cursor-not-allowed'
            }
          `}
        >
          Give Change
        </button>

        <button
          onClick={handleOptimalSolution}
          disabled={!isActive}
          className={`
            py-3 px-4 rounded-xl font-bold border-2 transition-all duration-200
            ${
              isActive
                ? 'border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white'
                : 'border-gray-400 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          💡 Hint
        </button>
      </div>
    </div>
  );
};
