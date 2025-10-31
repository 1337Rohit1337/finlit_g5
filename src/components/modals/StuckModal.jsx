/* -------------------------------------------
 * Stuck Detection Modal
 * ------------------------------------------ */
import { AnimatePresence,motion  } from "framer-motion";
export function StuckModal({ open, onTryAgain, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-md rounded-3xl bg-gradient-to-br from-red-50 to-orange-50 shadow-2xl border border-red-200 p-6 text-center"
            initial={{ scale: 0.85, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="text-6xl mb-2"
            >
              🤔
            </motion.div>
            <h2 className="text-2xl font-extrabold text-red-700">Stuck?</h2>
            <p className="text-red-900/80 mt-1">
              No more trades available! You might need to find a different trading path to reach your goal.
            </p>
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800">
                💡 <strong>Tip:</strong> Try thinking about the order of trades. Sometimes you need to work backwards from your goal!
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={onTryAgain}
                className="px-4 py-2 rounded-xl bg-red-500 text-white font-bold shadow hover:bg-red-600 active:scale-95 transition"
              >
                Try Again 🔄
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white border border-red-300 text-red-700 font-bold shadow hover:bg-red-50 active:scale-95 transition"
              >
                Keep Exploring 🤷‍♂️
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default StuckModal;