"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Enhanced quests for kids
const quests = [
  {
    id: 1,
    title: "Buy treats for Mom 🍫",
    description: "Mom loves chocolates and a good book! Help her by buying these items.",
    items: [
      { id: 1, name: "Chocolate 🍫", price: 150 },
      { id: 2, name: "Book 📚", price: 200 },
    ],
  },
  {
    id: 2,
    title: "Prepare Grandma’s Garden 🌸",
    description: "Grandma loves gardening! Buy seeds and a watering can to help her.",
    items: [
      { id: 3, name: "Flower Seeds 🌱", price: 100 },
      { id: 4, name: "Watering Can 💧", price: 150 },
    ],
  },
  {
    id: 3,
    title: "Gift a toy to your Brother 🚗",
    description: "Your brother has been good! Buy him a fun toy car.",
    items: [
      { id: 5, name: "Toy Car 🚗", price: 250 },
    ],
  },
];

export default function UpiPaymentQuest() {
  const initialBalance = 1000;
  const [wallet, setWallet] = useState(initialBalance);
  const [activeQuestIndex, setActiveQuestIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [showCongrats, setShowCongrats] = useState(false);
  const [coinAnim, setCoinAnim] = useState(false);

  const currentQuest = quests[activeQuestIndex];

  const handlePayment = (item) => {
    if (wallet >= item.price) {
      setCoinAnim(true);
      setTimeout(() => setCoinAnim(false), 800);

      setTimeout(() => {
        setWallet(wallet - item.price);
        setInventory([...inventory, item]);
        setSelectedItem(null);

        if (activeQuestIndex + 1 < quests.length) {
          setActiveQuestIndex(activeQuestIndex + 1);
        } else {
          setShowCongrats(true);
        }
      }, 800);
    } else {
      alert("Oops! Not enough balance!");
    }
  };

  return (
    <div className="p-6 bg-yellow-50 min-h-screen flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-2 text-center text-indigo-700">🛒 UPI Shopping Quest</h1>
      <p className="text-lg mb-6">Wallet Balance: <span className="font-bold">₹{wallet}</span></p>

      {/* Quest Info */}
      <div className="bg-white p-4 rounded-xl shadow-md mb-6 max-w-3xl text-center">
        <h2 className="text-xl font-semibold mb-2">{currentQuest.title}</h2>
        <p className="text-gray-700">{currentQuest.description}</p>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl">
        {currentQuest.items.map((item) => {
          const bought = inventory.find((i) => i.id === item.id);
          return (
            <div
              key={item.id}
              className={`bg-white p-4 rounded-xl shadow-md hover:shadow-xl cursor-pointer flex flex-col items-center transition ${bought ? "opacity-50 cursor-not-allowed" : ""}`}
              onClick={() => !bought && setSelectedItem(item)}
            >
              <div className="text-5xl mb-2">{item.name.split(" ").pop()}</div>
              <p className="font-semibold">{item.name}</p>
              <p className="mb-2">Price: ₹{item.price}</p>
              {bought ? (
                <p className="text-green-600 font-bold">✅ Purchased</p>
              ) : (
                <p className="text-sm text-gray-600 text-center">Click to Buy 🛒</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Coin Animation */}
      <AnimatePresence>
        {coinAnim && (
          <motion.div
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: -200, opacity: 0 }}
            exit={{ opacity: 0 }}
            className="absolute w-6 h-6 bg-yellow-400 rounded-full shadow-lg"
          />
        )}
      </AnimatePresence>

      {/* Payment Modal (PhonePe Style) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              className="bg-white p-6 rounded-2xl shadow-2xl w-80"
            >
              {/* Payment Header */}
              <div className="text-center mb-4">
                <h2 className="text-xl font-bold">{selectedItem.name}</h2>
                <p className="text-gray-700">₹{selectedItem.price}</p>
              </div>

              {/* QR & Wallet Info */}
              <div className="bg-gray-100 p-4 rounded-xl flex flex-col items-center mb-4">
                <div className="w-32 h-32 mb-2">
                  <img src="/images/qr.png" alt="QR code" className="w-full h-full object-contain" />
                </div>
                <p className="text-sm text-gray-600">Wallet Balance: ₹{wallet}</p>
              </div>

              {/* Pay / Cancel Buttons */}
              <div className="flex flex-col gap-2">
                <button
                  className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl font-bold"
                  onClick={() => handlePayment(selectedItem)}
                >
                  Pay Now
                </button>
                <button
                  className="bg-red-400 hover:bg-red-500 text-white py-2 rounded-xl font-bold"
                  onClick={() => setSelectedItem(null)}
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Congrats Screen */}
      <AnimatePresence>
        {showCongrats && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-yellow-100 flex flex-col items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-sm"
            >
              <h2 className="text-3xl font-bold mb-4">🎉 Quest Completed! 🎉</h2>
              <p className="text-lg mb-4">
                You bought all items for your family! Inventory: {inventory.map(i => i.name).join(", ")}
              </p>
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-xl font-bold"
                onClick={() => {
                  setShowCongrats(false);
                  setWallet(initialBalance);
                  setInventory([]);
                  setActiveQuestIndex(0);
                }}
              >
                Play Again
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
