import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface OnboardingModalProps {
  onComplete: (name: string) => void;
}

export function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [name, setName] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setIsVisible(false);
      setTimeout(() => onComplete(name.trim()), 300);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="bg-[var(--card-1)] rounded-3xl shadow-[var(--shadow-main)] w-full max-w-md relative z-10 p-8 border border-[var(--border-color)] text-center"
          >
            <div className="w-16 h-16 bg-[var(--text-main)] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-3 text-[var(--text-main)] font-bengali">স্বাগতম!</h1>
            <p className="text-[var(--text-muted)] mb-8 font-kalpurush text-lg tracking-wide">
              আপনার নাম কি?
            </p>
            
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-5 py-4 bg-[#FFFFFF] border border-[var(--border-color)] rounded-2xl outline-none focus:border-[var(--text-main)] text-[var(--text-main)] transition-all text-center text-lg mb-6 shadow-inner focus:ring-4 ring-black/5"
              />
              <button
                type="submit"
                disabled={!name.trim()}
                className="w-full py-4 bg-[var(--text-main)] disabled:opacity-50 disabled:cursor-not-allowed text-[#FFFFFF] font-semibold rounded-2xl hover:opacity-90 transition-all shadow-lg hover:shadow-xl disabled:hover:shadow-none text-lg"
              >
                শুরু করি
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
