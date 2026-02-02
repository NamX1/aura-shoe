"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ArrowRight, Activity, Zap, Wind } from 'lucide-react';

type Question = {
  id: number;
  text: string;
  options: { label: string; icon: React.ReactNode; value: string }[];
};

const questions: Question[] = [
  {
    id: 1,
    text: "What is your main goal?",
    options: [
      { label: "Daily Lifestyle", icon: <Wind className="w-4 h-4" />, value: "lifestyle" },
      { label: "High Performance", icon: <Zap className="w-4 h-4" />, value: "performance" },
    ]
  },
  {
    id: 2,
    text: "Preferred cushioning feel?",
    options: [
      { label: "Cloud Soft", icon: <Sparkles className="w-4 h-4" />, value: "soft" },
      { label: "Responsive & Snap", icon: <Activity className="w-4 h-4" />, value: "responsive" },
    ]
  },
  {
    id: 3,
    text: "Your aesthetic vibe?",
    options: [
      { label: "Minimalist Clean", icon: <div className="w-3 h-3 bg-gray-300 rounded-full"/>, value: "clean" },
      { label: "Bold Statement", icon: <div className="w-3 h-3 bg-orange-500 rounded-full"/>, value: "bold" },
    ]
  }
];

// --- DATABASE LENGKAP (8 KOMBINASI) ---
// Format Key: [Goal]-[Cushion]-[Vibe]
// productId merujuk pada ID di page.tsx
const recommendations: Record<string, any> = {
  // 1. LIFESTYLE GROUP
  "lifestyle-soft-clean": { productId: 3, name: "Ultraboost Light", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800", desc: "The ultimate comfort for your daily minimalist rotation." },
  "lifestyle-soft-bold": { productId: 4, name: "Air Max 97", image: "https://images.unsplash.com/photo-1584539696499-122580769d67?auto=format&fit=crop&q=80&w=800", desc: "Bold design with pillow-soft cushioning for making a statement." },
  "lifestyle-responsive-clean": { productId: 2, name: "Zoom Fly 5", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800", desc: "Sleek looks with a snappy feel for the fast-paced city life." },
  "lifestyle-responsive-bold": { productId: 1, name: "Velocity Nitro 2", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800", desc: "Aggressive style meets responsive agility." },

  // 2. PERFORMANCE GROUP
  "performance-soft-clean": { productId: 3, name: "Ultraboost Light", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800", desc: "Energy return that keeps you running longer in style." },
  "performance-soft-bold": { productId: 4, name: "Air Max 97", image: "https://images.unsplash.com/photo-1584539696499-122580769d67?auto=format&fit=crop&q=80&w=800", desc: "Iconic performance cushioning with a standout look." },
  "performance-responsive-clean": { productId: 2, name: "Zoom Fly 5", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800", desc: "Race-day engineering wrapped in a clean silhouette." },
  "performance-responsive-bold": { productId: 1, name: "Velocity Nitro 2", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800", desc: "Explosive speed and grip for the serious athlete." },
  
  // Fallback
  "default": { productId: 2, name: "Zoom Fly 5", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800", desc: "The perfect hybrid of speed and style." }
};

export default function ShoeMatchmaker({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleOptionClick = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setIsCalculating(true);
      setTimeout(() => {
        // Logic Match
        const key = newAnswers.join('-');
        console.log("User Pattern:", key); // Debugging di console
        const match = recommendations[key] || recommendations["default"];
        setResult(match);
        setIsCalculating(false);
      }, 1500);
    }
  };

  // --- FUNGSI BARU: HANDLE VIEW PRODUCT ---
  const handleViewProduct = () => {
    if (!result) return;
    
    // 1. Tutup Modal
    onClose();

    // 2. Tunggu sebentar (biar animasi tutup selesai), lalu scroll
    setTimeout(() => {
      const element = document.getElementById(`product-${result.productId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Optional: Kasih efek highlight/blink
        element.classList.add('ring-4', 'ring-black', 'ring-offset-4');
        setTimeout(() => element.classList.remove('ring-4', 'ring-black', 'ring-offset-4'), 2000);
      } else {
        console.warn("Product ID not found in DOM:", result.productId);
      }
    }, 300);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
    >
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative flex flex-col max-h-[85vh] overflow-hidden">
        
        {/* Header Area */}
        <div className="shrink-0 relative">
             {!result && !isCalculating && (
                 <div className="absolute top-0 left-0 h-1 bg-black transition-all duration-500 z-20" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
            )}
            <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full z-10 transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar flex flex-col justify-center min-h-75">
          <AnimatePresence mode="wait">
            
            {/* Questions View */}
            {!isCalculating && !result && (
              <motion.div key={step} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="w-full">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Step {step + 1} of {questions.length}</span>
                <h2 className="text-2xl font-bold mb-6 text-gray-900 leading-tight">{questions[step].text}</h2>
                <div className="space-y-3">
                  {questions[step].options.map((opt) => (
                    <button key={opt.label} onClick={() => handleOptionClick(opt.value)} className="w-full flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-black hover:bg-gray-50 transition-all group text-left">
                      <span className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-white group-hover:shadow-sm transition-all">{opt.icon}</span>
                      <span className="font-medium text-gray-700 group-hover:text-black">{opt.label}</span>
                      <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Calculating View */}
            {isCalculating && (
              <motion.div key="calculating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-10">
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-10 h-10 border-4 border-gray-100 border-t-black rounded-full mb-4"/>
                <h3 className="text-lg font-bold text-gray-900">Calculating match...</h3>
              </motion.div>
            )}

            {/* Result View */}
            {result && (
              <motion.div key="result" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">PERFECT MATCH</p>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{result.name}</h2>
                
                <div className="relative w-full h-48 bg-gray-50 rounded-2xl mb-5 overflow-hidden flex items-center justify-center group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,white,transparent)] opacity-50" />
                    <motion.img 
                        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                        src={result.image} alt={result.name} 
                        className="h-[85%] object-contain drop-shadow-xl z-10" 
                    />
                </div>
                
                <p className="text-sm text-gray-600 mb-6 leading-relaxed px-2">{result.desc}</p>
                
                {/* BUTTON YANG SUDAH DIPERBAIKI */}
                <button 
                  onClick={handleViewProduct}
                  className="w-full bg-black text-white py-3.5 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-sm shadow-lg shadow-gray-200 cursor-pointer"
                >
                    View Product Details <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}