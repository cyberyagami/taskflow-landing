import { X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DemoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      {/* Modal container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className="relative max-w-md w-full p-8 bg-[#111111] border border-white/10 rounded-2xl shadow-2xl text-center"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X size={20} strokeWidth={2} />
        </button>

        {/* Modal content */}
        <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">
          This is a Demo Project
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          This is a conceptual portfolio project built by Cyber Yagami. If you
          need a high-converting website or app like this, let's work together.
        </p>

        {/* Primary CTA: Visit Portfolio */}
        <a
          href="https://cyber-yagami-v2.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center bg-white text-black font-semibold px-6 py-3 rounded-lg transition-colors hover:bg-gray-200 cursor-pointer mb-6"
        >
          Visit My Portfolio
        </a>
      </motion.div>
    </div>
  );
}
