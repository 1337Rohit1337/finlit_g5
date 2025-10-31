import React from 'react';
import { Trophy, Star, Heart, Target, Clock } from 'lucide-react';

export const ScoreBoard = ({ gameState, timeRemaining }) => {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-2xl shadow-xl">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Level */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Trophy className="w-5 h-5 mr-1" />
            <span className="text-sm font-medium">Level</span>
          </div>
          <div className="text-2xl font-bold">{gameState.level}</div>
        </div>

        {/* XP */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Star className="w-5 h-5 mr-1" />
            <span className="text-sm font-medium">XP</span>
          </div>
          <div className="text-2xl font-bold">{gameState.xp}</div>
        </div>

        {/* CSP */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Heart className="w-5 h-5 mr-1" />
            <span className="text-sm font-medium">CSP</span>
          </div>
          <div className="text-2xl font-bold">{gameState.csp}</div>
        </div>

        {/* Accuracy */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Target className="w-5 h-5 mr-1" />
            <span className="text-sm font-medium">Accuracy</span>
          </div>
          <div className="text-lg font-bold">
            {gameState.correctTransactions + gameState.mistakes > 0
              ? Math.round(
                  (gameState.correctTransactions /
                    (gameState.correctTransactions + gameState.mistakes)) *
                    100
                )
              : 100}
            %
          </div>
        </div>

        {/* Timer */}
        {timeRemaining !== undefined && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Clock className="w-5 h-5 mr-1" />
              <span className="text-sm font-medium">Time</span>
            </div>
            <div
              className={`text-lg font-bold ${
                timeRemaining < 30 ? 'text-red-200' : ''
              }`}
            >
              {Math.floor(timeRemaining / 60)}:
              {(timeRemaining % 60).toString().padStart(2, '0')}
            </div>
          </div>
        )}
      </div>

      {/* Money */}
      <div className="mt-4 pt-4 border-t border-white border-opacity-30">
        <div className="text-center">
          <div className="text-sm font-medium mb-1">Cash Register</div>
          <div
            className={`text-3xl font-bold ${
              gameState.money >= 0 ? 'text-green-300' : 'text-red-300'
            }`}
          >
            ₹{gameState.money}
          </div>
        </div>
      </div>
    </div>
  );
};
