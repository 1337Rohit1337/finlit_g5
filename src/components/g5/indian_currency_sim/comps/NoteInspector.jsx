import React from 'react';
import { Shield, AlertTriangle, X, CheckCircle } from 'lucide-react';

export const NoteInspector = ({ currency, onAccept, onReject, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Note Inspector</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Note Display */}
        <div className="text-center mb-6">
          <div
            className="w-48 h-28 mx-auto rounded-lg shadow-lg flex flex-col items-center justify-center text-white font-bold text-2xl mb-4"
            style={{ backgroundColor: currency.color }}
          >
            <div className="text-sm opacity-75">₹</div>
            <div>{currency.denomination}</div>
            <div className="text-xs opacity-75">Reserve Bank of India</div>
          </div>
          
          <p className="text-gray-600 text-sm">
            Examine this ₹{currency.denomination} note carefully
          </p>
        </div>

        {/* Security Features */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-blue-500" />
            Security Features to Check:
          </h4>
          <div className="space-y-2">
            {currency.securityFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 p-2 bg-blue-50 rounded-lg"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700">{feature}</span>
                <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
              </div>
            ))}
          </div>
        </div>

        {/* Authenticity Status */}
        <div className="mb-6 p-4 rounded-xl border-2">
          {currency.isAuthentic ? (
            <div className="flex items-center space-x-2 text-green-600">
              <Shield className="w-6 h-6" />
              <div>
                <p className="font-semibold">Authentic Note</p>
                <p className="text-sm text-gray-600">
                  All security features are present
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-red-600">
              <AlertTriangle className="w-6 h-6" />
              <div>
                <p className="font-semibold">Suspicious Note</p>
                <p className="text-sm text-gray-600">
                  Security features appear compromised
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={onAccept}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Accept Note
          </button>
          <button
            onClick={onReject}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
          >
            <X className="w-5 h-5 mr-2" />
            Reject Note
          </button>
        </div>
      </div>
    </div>
  );
};
