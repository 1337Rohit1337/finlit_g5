import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getChapterData, getCharacterData, getBackgroundData } from './storyData';

const ChapterIntro = ({ 
  chapterNumber, 
  isOpen, 
  onClose, 
  onStartGame 
}) => {
  if (!isOpen) return null;

  const chapterData = getChapterData(chapterNumber);
  const characterData = getCharacterData(chapterData?.intro?.character);
  const backgroundData = getBackgroundData(chapterData?.intro?.background);

  if (!chapterData) return null;

  const handleStartGame = () => {
    onStartGame();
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
          className={`max-w-4xl w-full mx-4 rounded-3xl shadow-2xl overflow-hidden bg-gradient-to-br ${backgroundData?.gradient || 'from-blue-100 to-purple-100'}`}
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
              <div className="text-6xl mb-4">📖</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Chapter {chapterNumber}
              </h1>
              <h2 className="text-2xl font-bold text-blue-600 mb-1">
                {chapterData.title}
              </h2>
              <p className="text-lg text-gray-600">
                {chapterData.subtitle}
              </p>
            </motion.div>
          </div>

          {/* Story Content */}
          <div className="p-8">
            {/* Story Paragraphs */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {chapterData.intro.title}
              </h3>
              <div className="space-y-4">
                {chapterData.intro.content.map((paragraph, index) => (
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
            {characterData && chapterData.intro.characterSpeech && (
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 border-l-4 border-blue-500"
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
                      "{chapterData.intro.characterSpeech}"
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div
              className="flex justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-white/80 backdrop-blur-sm text-gray-700 font-semibold hover:bg-white/90 transition-all duration-200 border border-gray-300"
              >
                Skip Story
              </button>
              <button
                onClick={handleStartGame}
                className="px-8 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Begin Chapter! 🚀
              </button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ChapterIntro;