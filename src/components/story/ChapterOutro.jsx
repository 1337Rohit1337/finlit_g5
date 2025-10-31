import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getChapterData, getCharacterData, getBackgroundData } from './storyData';

const ChapterOutro = ({ 
  chapterNumber, 
  isOpen, 
  onClose, 
  onNextChapter,
  completionData,
  xpEarned,
  unlockedItems = []
}) => {
  if (!isOpen) return null;

  const chapterData = getChapterData(chapterNumber);
  const characterData = getCharacterData(chapterData?.outro?.character);
  const backgroundData = getBackgroundData(chapterData?.outro?.background);

  if (!chapterData) return null;

  const isLastChapter = chapterNumber === 6;
  const hasNextChapter = chapterNumber < 6;

  const handleNextChapter = () => {
    if (onNextChapter) {
      onNextChapter();
    }
    onClose();
  };

  const handleFinish = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className={`max-w-4xl w-full mx-4 rounded-3xl shadow-2xl overflow-hidden bg-gradient-to-br ${backgroundData?.gradient || 'from-green-100 to-blue-100'}`}
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: "spring", duration: 0.6 }}
        >
          {/* Header */}
          <div className="bg-white/90 backdrop-blur-sm p-6 border-b border-white/20">
            <motion.div
              className="text-center"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-6xl mb-4">🎉</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Chapter {chapterNumber} Complete!
              </h1>
              <h2 className="text-2xl font-bold text-green-600 mb-1">
                {chapterData.title}
              </h2>
              <p className="text-lg text-gray-600">
                {chapterData.subtitle}
              </p>
            </motion.div>
          </div>

          {/* Story Content */}
          <div className="p-8">
            {/* Completion Story */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {chapterData.outro.title}
              </h3>
              <div className="space-y-4">
                {chapterData.outro.content.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    className="text-gray-700 leading-relaxed"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.2 }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </motion.div>

            {/* Character Speech */}
            {characterData && chapterData.outro.characterSpeech && (
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 border-l-4 border-green-500"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0 }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{characterData.emoji}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 mb-2">
                      {characterData.name}
                    </h4>
                    <p className="text-gray-700 italic leading-relaxed">
                      "{chapterData.outro.characterSpeech}"
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Rewards Summary */}
            <motion.div
              className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>🏆</span> Chapter Rewards
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* XP Earned */}
                <div className="bg-white/80 rounded-xl p-4">
                  <div className="text-2xl font-bold text-blue-600">
                    +{xpEarned} XP
                  </div>
                  <div className="text-sm text-gray-600">Experience Points</div>
                </div>

                {/* Items Unlocked */}
                {unlockedItems.length > 0 && (
                  <div className="bg-white/80 rounded-xl p-4">
                    <div className="text-lg font-bold text-purple-600 mb-2">
                      New Items Unlocked!
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {unlockedItems.slice(0, 3).map((item, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-medium"
                        >
                          {item}
                        </span>
                      ))}
                      {unlockedItems.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                          +{unlockedItems.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Next Chapter Hint */}
            {hasNextChapter && chapterData.outro.nextChapterHint && (
              <motion.div
                className="bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
              >
                <h4 className="text-lg font-bold text-blue-800 mb-2 flex items-center gap-2">
                  <span>🔮</span> What's Next?
                </h4>
                <p className="text-blue-700 italic">
                  {chapterData.outro.nextChapterHint}
                </p>
              </motion.div>
            )}

            {/* Final Message for Last Chapter */}
            {isLastChapter && chapterData.outro.finalMessage && (
              <motion.div
                className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-8 border-2 border-purple-300"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 }}
              >
                <h4 className="text-xl font-bold text-purple-800 mb-3 flex items-center gap-2">
                  <span>👑</span> Journey Complete!
                </h4>
                <p className="text-purple-700 text-lg leading-relaxed">
                  {chapterData.outro.finalMessage}
                </p>
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div
              className="flex justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 }}
            >
              <button
                onClick={handleFinish}
                className="px-6 py-3 rounded-xl bg-white/80 backdrop-blur-sm text-gray-700 font-semibold hover:bg-white/90 transition-all duration-200 border border-gray-300"
              >
                {isLastChapter ? "Finish Journey" : "Continue Later"}
              </button>
              
              {hasNextChapter && (
                <button
                  onClick={handleNextChapter}
                  className="px-8 py-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Next Chapter! ➡️
                </button>
              )}
              
              {isLastChapter && (
                <button
                  onClick={handleFinish}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Celebrate Victory! 🎊
                </button>
              )}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ChapterOutro;