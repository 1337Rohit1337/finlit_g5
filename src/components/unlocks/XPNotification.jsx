import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getItemById } from './unlockData';

const XPNotification = ({ isOpen, xpEarned, newUnlocks, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed top-4 right-4 z-50 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-2xl shadow-2xl max-w-sm"
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="text-3xl">🎉</div>
          <div>
            <h3 className="font-bold text-lg">Quest Complete!</h3>
            <p className="text-sm opacity-90">+{xpEarned} XP Earned!</p>
          </div>
        </div>
        
        {newUnlocks && newUnlocks.length > 0 && (
          <div className="mt-3 space-y-2">
            <div className="text-sm font-semibold">🔓 New Items Unlocked:</div>
            {newUnlocks.map((itemId, index) => {
              const item = getItemById(itemId);
              return (
                <motion.div
                  key={index}
                  className="bg-white/20 rounded-lg p-2 text-sm flex items-center gap-2"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="text-lg">{item?.emoji || '🎁'}</span>
                  <span>{item?.name || itemId}</span>
                </motion.div>
              );
            })}
          </div>
        )}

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

export default XPNotification;