import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = ["establishing secure session...", "loading portfolio.exe", "$ whoami -> rohan"];

const Loader = ({ onDone }) => {
  const [visible, setVisible] = useState(true);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex < LINES.length - 1) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 380);
      return () => clearTimeout(t);
    }
    const done = setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 550);
    return () => clearTimeout(done);
  }, [lineIndex, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-base-950 flex items-center justify-center"
        >
          <div className="font-mono text-sm text-emerald-400 w-72">
            {LINES.slice(0, lineIndex + 1).map((line, i) => (
              <p key={i} className="mb-1 text-slate-400">
                <span className="text-emerald-500">$</span> {line}
              </p>
            ))}
            <span className="inline-block w-2 h-4 bg-emerald-400 animate-blink align-middle" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
