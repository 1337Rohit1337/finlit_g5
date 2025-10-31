import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const UnlockNotification = ({ isOpen, unlockedItems, totalXP, onClose }) => {
  if (!isOpen || !unlockedItems || unlockedItems.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed top-4 right-4 z-50 bg-gradient-to-r from-purple-500 to-pink-600 text-white p-6 rounded-2xl shadow-2xl max-w-sm"
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="text-3xl">🎉</div>
          <div>
            <h3 className="font-bold text-lg">New Items Unlocked!</h3>
            <p className="text-sm opacity-90">Total XP: {totalXP}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          {unlockedItems.slice(0, 3).map((item, index) => (
            <motion.div
              key={index}
              className="bg-white/20 rounded-lg p-2 text-sm"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              🔓 {item.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </motion.div>
          ))}
          {unlockedItems.length > 3 && (
            <div className="text-sm opacity-75">
              +{unlockedItems.length - 3} more items unlocked!
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-white/20 hover:bg-white/30 rounded-lg py-2 text-sm font-medium transition-colors"
        >
          Awesome! ✨
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default UnlockNotification;