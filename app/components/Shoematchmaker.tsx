"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ArrowRight, Activity, Zap, Wind } from 'lucide-react';

type Trait =
  | "easy"
  | "tempo"
  | "race"
  | "road"
  | "mixed"
  | "treadmill"
  | "lowCadence"
  | "highCadence"
  | "neutral"
  | "needsStability";

type AnswerOption = {
  label: string;
  icon: React.ReactNode;
  value: string;
  traits: Trait[];
  summary: string;
};

type Question = {
  id: number;
  text: string;
  options: AnswerOption[];
};

const questions: Question[] = [
  {
    id: 1,
    text: "Your usual pace?",
    options: [
      {
        label: "Easy / Recovery",
        icon: <Wind className="w-4 h-4" />,
        value: "easy",
        traits: ["easy"],
        summary: "Easy pace",
      },
      {
        label: "Steady / Tempo",
        icon: <Activity className="w-4 h-4" />,
        value: "tempo",
        traits: ["tempo"],
        summary: "Tempo pace",
      },
      {
        label: "Fast / Race",
        icon: <Zap className="w-4 h-4" />,
        value: "race",
        traits: ["race"],
        summary: "Race pace",
      },
    ]
  },
  {
    id: 2,
    text: "Where do you run most?",
    options: [
      {
        label: "Road / City",
        icon: <Activity className="w-4 h-4" />,
        value: "road",
        traits: ["road"],
        summary: "Road terrain",
      },
      {
        label: "Mixed (road + light trail)",
        icon: <Wind className="w-4 h-4" />,
        value: "mixed",
        traits: ["mixed"],
        summary: "Mixed terrain",
      },
      {
        label: "Treadmill",
        icon: <Sparkles className="w-4 h-4" />,
        value: "treadmill",
        traits: ["treadmill", "road"],
        summary: "Treadmill miles",
      },
    ]
  },
  {
    id: 3,
    text: "Cadence / step rate?",
    options: [
      {
        label: "Low (<165 spm)",
        icon: <Wind className="w-4 h-4" />,
        value: "low",
        traits: ["lowCadence"],
        summary: "Low cadence",
      },
      {
        label: "Medium (165-180 spm)",
        icon: <Activity className="w-4 h-4" />,
        value: "medium",
        traits: [],
        summary: "Medium cadence",
      },
      {
        label: "High (>180 spm)",
        icon: <Zap className="w-4 h-4" />,
        value: "high",
        traits: ["highCadence"],
        summary: "High cadence",
      },
    ]
  },
  {
    id: 4,
    text: "Gait / arch type?",
    options: [
      {
        label: "Neutral",
        icon: <Sparkles className="w-4 h-4" />,
        value: "neutral",
        traits: ["neutral"],
        summary: "Neutral gait",
      },
      {
        label: "Mild overpronation",
        icon: <Activity className="w-4 h-4" />,
        value: "mild-overpronation",
        traits: ["needsStability"],
        summary: "Mild overpronation",
      },
      {
        label: "Overpronation",
        icon: <Wind className="w-4 h-4" />,
        value: "overpronation",
        traits: ["needsStability"],
        summary: "Overpronation",
      },
    ]
  }
];

type ProductProfile = {
  productId: number;
  name: string;
  image: string;
  desc: string;
  traits: Trait[];
  tech: string[];
};

type MatchResult = ProductProfile & {
  fitScore: number;
  reasons: string[];
  profile: string;
  note?: string;
};

const traitReasons: Record<Trait, string> = {
  easy: "Plush cushioning for relaxed, easy miles.",
  tempo: "Responsive feel that supports steady tempo runs.",
  race: "Light, snappy platform for faster efforts.",
  road: "Smooth transitions on hard surfaces.",
  mixed: "Grippy outsole suited for mixed terrain.",
  treadmill: "Controlled, smooth ride for treadmill sessions.",
  lowCadence: "Stable base for longer stride patterns.",
  highCadence: "Lightweight build for quick turnover.",
  neutral: "Neutral platform for balanced gait mechanics.",
  needsStability: "Extra support recommended for stability needs.",
};

const productProfiles: ProductProfile[] = [
  {
    productId: 1,
    name: "Velocity Nitro 2",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800",
    desc: "Responsive daily trainer built for versatile training days.",
    traits: ["tempo", "mixed", "road", "neutral"],
    tech: ["Nitro Foam midsole", "Pumagrip outsole", "Engineered mesh upper"],
  },
  {
    productId: 2,
    name: "Adizero EVO SL",
    image: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/b8d2e6f0cdd940f6bb2988cb68ee5bf0_9366/Sepatu_Adizero_EVO_SL_Hitam_JP7149_HM1.jpg",
    desc: "Lightweight speed trainer for fast-paced road work.",
    traits: ["race", "road", "highCadence", "neutral"],
    tech: ["Lightstrike Pro", "Engineered mesh upper", "Lightweight build"],
  },
  {
    productId: 3,
    name: "Ultraboost Light",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800",
    desc: "Smooth, cushioned ride for daily mileage and recovery.",
    traits: ["easy", "road", "lowCadence", "neutral"],
    tech: ["Light Boost midsole", "Primeknit+ upper", "Continental rubber"],
  },
  {
    productId: 4,
    name: "Air Max 97",
    image: "https://static.nike.com/a/images/t_PDP_864_v1/f_auto,b_rgb:f5f5f5,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/6a3671b8-f115-44f6-9ab6-3798d55210eb/custom-nike-air-max-97-shoes-by-you.png",
    desc: "Iconic cushioning and comfort for casual strides.",
    traits: ["easy", "road", "lowCadence", "neutral"],
    tech: ["Full Air unit", "Synthetic upper", "Rubber outsole"],
  },
  {
    productId: 5,
    name: "Gel-Nimbus 26",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    desc: "Premium cushioning for long, easy runs and recovery days.",
    traits: ["easy", "road", "lowCadence", "neutral"],
    tech: ["FF BLAST+ ECO", "Engineered knit upper", "AHAR+ outsole"],
  },
  {
    productId: 6,
    name: "FuelCell Rebel v4",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800",
    desc: "Snappy, lightweight trainer for tempo and speed workouts.",
    traits: ["tempo", "road", "highCadence", "neutral"],
    tech: ["FuelCell foam", "FantomFit mesh", "NDurance rubber"],
  },
  {
    productId: 7,
    name: "Clifton 10",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800",
    desc: "Smooth, soft ride tuned for everyday mileage.",
    traits: ["easy", "road", "lowCadence", "neutral"],
    tech: ["CMEVA midsole", "Jacquard mesh", "Durabrasion rubber"],
  },
  {
    productId: 8,
    name: "Cloudmonster 2",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800",
    desc: "High-stack cushioning with energetic bounce for mixed training.",
    traits: ["tempo", "road", "mixed", "neutral"],
    tech: ["Helion superfoam", "CloudTec geometry", "Speedboard"],
  },
];

const buildMatch = (answers: AnswerOption[]): MatchResult => {
  const traits = new Set<Trait>();
  const profileParts: string[] = [];

  answers.forEach((answer) => {
    answer.traits.forEach((trait) => traits.add(trait));
    if (answer.summary) {
      profileParts.push(answer.summary);
    }
  });

  const traitList = Array.from(traits);
  const maxScore = traitList.length || 1;
  let best = productProfiles[0];
  let bestScore = -1;
  let matchedTraits: Trait[] = [];

  for (const product of productProfiles) {
    const matched = product.traits.filter((trait) => traits.has(trait));
    const score = matched.length;
    if (score > bestScore) {
      best = product;
      bestScore = score;
      matchedTraits = matched;
    }
  }

  const reasons = matchedTraits
    .map((trait) => traitReasons[trait])
    .filter(Boolean)
    .slice(0, 3);

  return {
    ...best,
    fitScore: Math.round((bestScore / maxScore) * 100),
    reasons,
    profile: profileParts.join(" • "),
    note: traits.has("needsStability")
      ? "Your gait suggests extra stability support. Consider stability trainers or insoles if needed."
      : undefined,
  };
};

export default function ShoeMatchmaker({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerOption[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);

  const handleOptionClick = (option: AnswerOption) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setIsCalculating(true);
      setTimeout(() => {
        const match = buildMatch(newAnswers);
        setResult(match);
        setIsCalculating(false);
      }, 900);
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
                    <button key={opt.label} onClick={() => handleOptionClick(opt)} className="w-full flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-black hover:bg-gray-50 transition-all group text-left">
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
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">GAIT MATCH</p>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{result.name}</h2>
                <p className="text-xs text-gray-500 mb-4">{result.profile}</p>
                <div className="mb-5">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-gray-400">
                    <span>Fit Score</span>
                    <span>{result.fitScore}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-black rounded-full" style={{ width: `${result.fitScore}%` }} />
                  </div>
                </div>
                
                <div className="relative w-full h-48 bg-gray-50 rounded-2xl mb-5 overflow-hidden flex items-center justify-center group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,white,transparent)] opacity-50" />
                    <motion.img 
                        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                        src={result.image} alt={result.name} 
                        className="h-[85%] object-contain drop-shadow-xl z-10" 
                    />
                </div>
                
                <p className="text-sm text-gray-600 mb-4 leading-relaxed px-2">{result.desc}</p>

                {result.reasons.length > 0 && (
                  <div className="text-left mb-4 px-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Why this match</p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {result.reasons.map((reason) => (
                        <li key={reason} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-black/70" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.note && (
                  <p className="text-xs text-amber-600 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2 mb-4">
                    {result.note}
                  </p>
                )}

                <div className="text-left mb-6 px-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Tech stack</p>
                  <p className="text-xs text-gray-500">{result.tech.join(" • ")}</p>
                </div>
                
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
