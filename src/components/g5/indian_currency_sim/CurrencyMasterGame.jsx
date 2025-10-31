import React, { useState } from 'react';
import { GameBoard } from './comps/GameBoard';
import { Play } from 'lucide-react';

export const CurrencyMasterGame = () => {
  const [gameState, setGameState] = useState({
    level: 1,
    xp: 0,
    csp: 0,
    money: 1000,
    currentCustomer: null,
    isGameActive: false,
    isLevelComplete: false,
    gameMode: 'challenge', // default mode
    mistakes: 0,
    correctTransactions: 0
  });

  const [showMainMenu, setShowMainMenu] = useState(true);

  const updateGameState = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const startGame = () => {
    setGameState({
      level: 1,
      xp: 0,
      csp: 0,
      money: 1000,
      currentCustomer: null,
      isGameActive: true,
      isLevelComplete: false,
      gameMode: 'challenge',
      mistakes: 0,
      correctTransactions: 0
    });
    setShowMainMenu(false);
  };

  const returnToMenu = () => {
    setShowMainMenu(true);
    setGameState(prev => ({ ...prev, isGameActive: false, currentCustomer: null }));
  };

  if (showMainMenu) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          {/* Logo */}
          <div className="text-6xl mb-4">🏪</div>
          
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Currency Master</h1>
          <p className="text-gray-600 mb-8">Learn Indian Currency Through Interactive Play!</p>
          
          {/* Features */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="text-2xl mb-2">🔍</div>
              <h3 className="font-bold text-purple-800">Detect Fake Notes</h3>
              <p className="text-sm text-purple-600">Learn security features of Indian currency</p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="text-2xl mb-2">💰</div>
              <h3 className="font-bold text-blue-800">Calculate Change</h3>
              <p className="text-sm text-blue-600">Master change calculation with different denominations</p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-2xl mb-2">⏱️</div>
              <h3 className="font-bold text-green-800">Time Challenge</h3>
              <p className="text-sm text-green-600">Serve customers quickly to earn bonus points</p>
            </div>
          </div>
          
          {/* Start Game Button */}
          <button
            onClick={startGame}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
          >
            <Play className="w-6 h-6 mr-2" />
            Start Game
          </button>
          
         
        </div>
      </div>
    );
  }

  return (
    <div>
     
      
      <GameBoard 
        gameState={gameState} 
        onUpdateGameState={updateGameState}
      />
    </div>
  );
};
