import React, { useState, useEffect } from 'react';
import { Customer } from './Customer';
import { CashRegister } from './CashRegister';
import { NoteInspector } from './NoteInspector';
import { ScoreBoard } from './ScoreBoard';
import { generateRandomPayment } from '../data/currencyData';
import { getRandomItem } from '../data/storeItems';
import { getRandomCustomer } from '../data/customer';
import { calculateTotalAmount, calculateChange, calculateXP, calculateCSP } from '../gameLogic';

export const GameBoard = ({ gameState, onUpdateGameState }) => {
  const [inspectingCurrency, setInspectingCurrency] = useState(null);
  const [gamePhase, setGamePhase] = useState('verification'); // 'verification' | 'change' | 'complete'
  const [verifiedPayment, setVerifiedPayment] = useState(0);
  const [transactionStartTime, setTransactionStartTime] = useState(Date.now());

  // Generate new customer
  const generateNewCustomer = () => {
    const item = getRandomItem(gameState.level);
    const customerInfo = getRandomCustomer();
    const currencies = generateRandomPayment(item.price);
    const paymentAmount = calculateTotalAmount(currencies);

    const newCustomer = {
      id: `customer-${Date.now()}`,
      name: customerInfo.name,
      avatar: customerInfo.avatar,
      patience: 120 - gameState.level * 10,
      maxPatience: 120 - gameState.level * 10,
      item,
      paymentAmount,
      currencies
    };

    onUpdateGameState({
      currentCustomer: newCustomer,
      isGameActive: true
    });

    setGamePhase('verification');
    setTransactionStartTime(Date.now());
  };

  // Handle note verification
  const handleNoteDecision = (isAccepted) => {
    if (!gameState.currentCustomer || !inspectingCurrency) return;

    const currency = inspectingCurrency;
    const isCorrectDecision =
      (isAccepted && currency.isAuthentic) || (!isAccepted && !currency.isAuthentic);

    if (!isCorrectDecision) {
      onUpdateGameState({
        mistakes: gameState.mistakes + 1,
        money: gameState.money - (isAccepted ? currency.denomination : 5)
      });
    }

    setInspectingCurrency(null);
    setVerifiedPayment(gameState.currentCustomer.paymentAmount);
    setGamePhase('change');
  };

  // Handle change given
  const handleChangeGiven = (change, isCorrect) => {
    if (!gameState.currentCustomer) return;

    const transactionTime = (Date.now() - transactionStartTime) / 1000;
    const timeBonus = Math.max(0, 1 - transactionTime / 60);
    const customerPatience =
      gameState.currentCustomer.patience / gameState.currentCustomer.maxPatience;

    if (isCorrect) {
      const xpGained = calculateXP(true, timeBonus, gameState.level);
      const cspGained = calculateCSP(true, timeBonus, customerPatience);

      onUpdateGameState({
        xp: gameState.xp + xpGained,
        csp: gameState.csp + cspGained,
        correctTransactions: gameState.correctTransactions + 1,
        money: gameState.money + gameState.currentCustomer.item.price
      });
    } else {
      onUpdateGameState({
        mistakes: gameState.mistakes + 1,
        csp: gameState.csp - 5,
        money:
          gameState.money -
          Math.abs(
            calculateTotalAmount(change) -
              calculateChange(verifiedPayment, gameState.currentCustomer.item.price)
          )
      });
    }

    setGamePhase('complete');

    setTimeout(() => {
      generateNewCustomer();
    }, 2000);
  };

  // Handle patience updates
  const handlePatienceChange = (patience) => {
    if (gameState.currentCustomer) {
      onUpdateGameState({
        currentCustomer: { ...gameState.currentCustomer, patience }
      });

      if (patience <= 0) {
        onUpdateGameState({
          csp: gameState.csp - 10,
          mistakes: gameState.mistakes + 1
        });

        setTimeout(() => {
          generateNewCustomer();
        }, 1500);
      }
    }
  };

  // Initialize first customer
  useEffect(() => {
    if (!gameState.currentCustomer && gameState.isGameActive) {
      generateNewCustomer();
    }
  }, [gameState.isGameActive]);

  const changeAmount = gameState.currentCustomer
    ? calculateChange(verifiedPayment, gameState.currentCustomer.item.price)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-4xl">🏪</div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Currency Master Shop</h1>
            <p className="text-gray-600">Learn Indian Currency Through Play!</p>
          </div>
        </div>
      </div>

      {/* Score Board */}
      <div className="mb-6">
        <ScoreBoard gameState={gameState} />
      </div>

      {/* Game Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Section */}
        <div>
          {gameState.currentCustomer ? (
            <Customer customer={gameState.currentCustomer} onPatienceChange={handlePatienceChange} />
          ) : (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center border-4 border-gray-200">
              <div className="text-6xl mb-4">🚫</div>
              <h3 className="text-xl font-bold text-gray-600 mb-2">No Customer</h3>
              <p className="text-gray-500">Waiting for next customer...</p>
              <button
                onClick={generateNewCustomer}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-xl transition-colors"
              >
                Start Game
              </button>
            </div>
          )}
        </div>

        {/* Cash Register Section */}
        <div>
          {gamePhase === 'change' && gameState.currentCustomer ? (
            <CashRegister
              changeAmount={changeAmount}
              onChangeGiven={handleChangeGiven}
              isActive={gameState.isGameActive}
            />
          ) : (
            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-green-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                {gamePhase === 'verification'
                  ? '🔍 Verify Payment First'
                  : gamePhase === 'complete'
                  ? '✅ Transaction Complete!'
                  : '💰 Cash Register Ready'}
              </h3>

              {gamePhase === 'verification' && gameState.currentCustomer && (
                <div className="text-center">
                  <p className="text-gray-600 mb-4">
                    Check the customer's payment for authentic notes before calculating change.
                  </p>
                  <div className="grid grid-cols-3 gap-2 justify-center">
                    {gameState.currentCustomer.currencies
                      .filter((c) => c.type === 'note')
                      .slice(0, 3)
                      .map((currency, index) => (
                        <button
                          key={index}
                          onClick={() => setInspectingCurrency(currency)}
                          className="p-3 bg-blue-100 hover:bg-blue-200 rounded-xl transition-colors"
                        >
                          <div
                            className="w-16 h-10 mx-auto rounded text-white text-sm font-bold flex items-center justify-center"
                            style={{ backgroundColor: currency.color }}
                          >
                            ₹{currency.denomination}
                          </div>
                          <p className="text-xs mt-2">Inspect</p>
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {gamePhase === 'complete' && (
                <div className="text-center">
                  <div className="text-4xl mb-4">🎉</div>
                  <p className="text-gray-600">Great job! Next customer coming soon...</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Note Inspector Modal */}
      {inspectingCurrency && (
        <NoteInspector
          currency={inspectingCurrency}
          onAccept={() => handleNoteDecision(true)}
          onReject={() => handleNoteDecision(false)}
          onClose={() => setInspectingCurrency(null)}
        />
      )}
    </div>
  );
};
