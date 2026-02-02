"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShoppingBag, ArrowRight, Layers, Wind, Activity, ArrowUpRight, Sparkles } from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import ShoeMatchmaker from '@/app/components/Shoematchmaker';
import CartSidebar from '@/app/components/CartSidebar';
import { useCart } from '@/app/store/useCart';

// --- DATA ---
const products = [
  {
    id: 1,
    name: "Velocity Nitro 2",
    brand: "PUMA",
    price: "IDR 2.499.000",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800",
    tech_specs: { upper: "Engineered Mesh", mid: "Nitro Foam", out: "Pumagrip" },
    category: "men"
  },
  {
    id: 2,
    name: "Adizero EVO SL",
    brand: "ADIDAS",
    price: "IDR 2.750.000",
    image: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/b8d2e6f0cdd940f6bb2988cb68ee5bf0_9366/Sepatu_Adizero_EVO_SL_Hitam_JP7149_HM1.jpg",
    tech_specs: { upper: "Engineered Mesh", mid: "Lightstrike Pro", out: "Continental™ Rubber" },
    category: "men"
  },
  {
    id: 3,
    name: "Ultraboost Light",
    brand: "ADIDAS",
    price: "IDR 3.100.000",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800",
    tech_specs: { upper: "Primeknit+ Forged", mid: "Light Boost", out: "Continental™" },
    category: "women"
  },
  {
    id: 4,
    name: "Air Max 97",
    brand: "NIKE",
    price: "IDR 2.800.000",
    image: "https://static.nike.com/a/images/t_PDP_864_v1/f_auto,b_rgb:f5f5f5,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/6a3671b8-f115-44f6-9ab6-3798d55210eb/custom-nike-air-max-97-shoes-by-you.png",
    tech_specs: { upper: "Synthetic", mid: "Full Air Unit", out: "Rubber" },
    category: "women"
  },
  {
    id: 5,
    name: "Gel-Nimbus 26",
    brand: "ASICS",
    price: "IDR 3.300.000",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    tech_specs: { upper: "Engineered Knit", mid: "FF BLAST+ ECO", out: "AHAR+ Rubber" },
    category: "men"
  },
  {
    id: 6,
    name: "FuelCell Rebel v4",
    brand: "NEW BALANCE",
    price: "IDR 2.999.000",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800",
    tech_specs: { upper: "FantomFit Mesh", mid: "FuelCell", out: "NDurance" },
    category: "men"
  },
  {
    id: 7,
    name: "Clifton 10",
    brand: "HOKA",
    price: "IDR 3.150.000",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800",
    tech_specs: { upper: "Jacquard Mesh", mid: "CMEVA", out: "Durabrasion Rubber" },
    category: "women"
  },
  {
    id: 8,
    name: "Cloudmonster 2",
    brand: "ON",
    price: "IDR 3.250.000",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800",
    tech_specs: { upper: "Engineered Mesh", mid: "Helion Superfoam", out: "CloudTec Rubber" },
    category: "women"
  }
];

type Product = typeof products[number];

// --- COMPONENT: RESPONSIVE MAGLEV CARD ---
const ProductCard = ({ product, anchorId }: { product: Product; anchorId?: string }) => {
  const [isDeconstructed, setIsDeconstructed] = useState(false);
  const [isHoverable, setIsHoverable] = useState(false); // State check device
  const addToCart = useCart((state) => state.addToCart);

  useEffect(() => {
    // Cek apakah device punya kemampuan hover (bukan touch)
    setIsHoverable(window.matchMedia("(hover: hover)").matches);
  }, []);

  // Physics Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });
  
  // Rotasi hanya aktif jika device support hover
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    if (!isHoverable) return; // Disable on mobile
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    x.set((clientX - left) / width - 0.5);
    y.set((clientY - top) / height - 0.5);
  }

  function onMouseLeave() {
    x.set(0); y.set(0);
  }

  return (
    <motion.div
      id={anchorId}
      style={{ 
        rotateX: isHoverable ? rotateX : 0, 
        rotateY: isHoverable ? rotateY : 0, 
        transformStyle: "preserve-3d" 
      }}
      onMouseMove={onMouseMove} 
      onMouseLeave={onMouseLeave}
      // Mobile: h-[380px], Desktop: h-[450px]
      className="group relative w-full h-112.5 bg-white rounded-3xl border border-gray-100 transition-all duration-300 select-none perspective-1000"
    >
      {/* Glare Effect (Hidden on mobile) */}
      <div className="hidden md:block absolute inset-0 z-40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-overlay" style={{ background: `radial-gradient(circle at ${glareX.get()} ${glareY.get()}, rgba(255,255,255,0.8), transparent 80%)` }} />
      
      <div className="relative h-full w-full rounded-3xl overflow-hidden bg-white shadow-xl shadow-gray-200/40" style={{ transformStyle: "preserve-3d" }}>
        
        <div className="absolute top-5 left-5 md:top-6 md:left-6 z-20 transform translate-z-20">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">{product.name}</h3>
            <p className="text-xs md:text-sm text-gray-400 font-medium">{product.brand}</p>
        </div>

        {/* Toggle Button larger touch target */}
        <button onClick={(e) => { e.stopPropagation(); setIsDeconstructed(!isDeconstructed); }} className={`absolute top-5 right-5 md:top-6 md:right-6 z-30 p-2 md:p-2 rounded-full transition-all duration-300 active:scale-95 md:hover:scale-110 ${isDeconstructed ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100 shadow-sm'}`}>
            <Layers className="w-5 h-5" />
        </button>

        {/* Product Image Area */}
        <div className={`absolute inset-0 flex items-center justify-center transition-colors duration-500 ${isDeconstructed ? 'bg-gray-50' : 'bg-white'}`} style={{ transformStyle: "preserve-3d" }}>
            <motion.div animate={{ opacity: isDeconstructed ? 0.1 : 1, scale: isDeconstructed ? 0.9 : 1, filter: isDeconstructed ? 'blur(4px)' : 'blur(0px)', z: isDeconstructed ? 0 : 50 }} className="relative w-[80%] md:w-3/4 aspect-square" style={{ transformStyle: "preserve-3d" }}>
                <img src={product.image} alt={product.name} className="w-full h-full object-contain drop-shadow-xl md:group-hover:scale-110 transition-transform duration-500" style={{ transform: "translateZ(40px)" }} />
            </motion.div>
            
            <AnimatePresence>
            {isDeconstructed && (
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 scale-90 md:scale-100">
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: -60, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="absolute flex items-center gap-4"><div className="text-right"><p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Upper</p><p className="text-xs font-semibold text-gray-900">{product.tech_specs.upper}</p></div><div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border border-gray-100"><Wind className="w-4 h-4 text-gray-600" /></div></motion.div>
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="absolute flex items-center gap-4 z-10"><div className="w-12 h-12 rounded-full bg-black text-white shadow-xl flex items-center justify-center"><Activity className="w-5 h-5" /></div></motion.div>
                    <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 60, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="absolute flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border border-gray-100"><Layers className="w-4 h-4 text-gray-600" /></div><div className="text-left"><p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Base</p><p className="text-xs font-semibold text-gray-900">{product.tech_specs.out}</p></div></motion.div>
                </div>
            )}
            </AnimatePresence>
        </div>

        <div className="absolute bottom-0 w-full p-5 md:p-6 flex justify-between items-end bg-linear-to-t from-white via-white/90 to-transparent transform translate-z-10">
            <div><p className="text-[10px] md:text-xs text-gray-500 mb-1">Price</p><p className="text-base md:text-lg font-bold text-gray-900">{product.price}</p></div>
            <button 
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center active:bg-gray-700 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- COMPONENT: HERO ---
const Hero = ({ onOpenQuiz }: { onOpenQuiz: () => void }) => (
  <section className="pt-28 md:pt-32 pb-12 md:pb-20 px-4 md:px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center min-h-auto md:min-h-[90vh]">
    <div className="space-y-6 md:space-y-8 order-2 lg:order-1 text-center lg:text-left">
      <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block px-3 py-1 rounded-full bg-gray-100 text-xs font-semibold tracking-wider text-gray-600">NEW ARRIVAL 2026</motion.span>
      {/* Font size adjusted: text-5xl on mobile */}
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-8xl font-bold tracking-tighter text-gray-900 leading-[0.95] md:leading-[0.9]">Pure <br/> Motion.</motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-base md:text-lg text-gray-500 max-w-md mx-auto lg:mx-0 leading-relaxed">Designed for the minimalists who demand performance. Experience the perfect balance of aesthetic and engineering.</motion.p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
        <motion.a
          href="#men"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-black text-white px-8 py-4 rounded-full text-sm font-medium flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors"
        >
          Shop Collection <ArrowRight className="w-4 h-4" />
        </motion.a>
        <motion.button onClick={onOpenQuiz} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white text-black border border-gray-200 px-8 py-4 rounded-full text-sm font-medium flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors shadow-sm">
            Find My Fit <Sparkles className="w-4 h-4 text-yellow-500" />
        </motion.button>
      </div>
    </div>
    
    <div className="relative h-87.5 md:h-125 w-full bg-gray-50 rounded-4xl md:rounded-[3rem] overflow-hidden flex items-center justify-center order-1 lg:order-2">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-white to-transparent opacity-50 blur-3xl" />
        <motion.img initial={{ opacity: 0, scale: 0.8, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1625&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Hero Shoe" className="relative z-10 w-[80%] drop-shadow-2xl"/>
    </div>
  </section>
);

const SectionTitle = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900 leading-tight">{title} <br/> <span className="text-gray-400">{subtitle}</span></h2>
    <a href="#" className="hidden md:flex items-center gap-2 text-sm font-semibold border-b border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-all">View All <ArrowRight className="w-4 h-4" /></a>
  </div>
);

// --- MAIN PAGE ---
export default function App() {
  const [showMatchmaker, setShowMatchmaker] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? products
        .map((product) => {
          const haystack = [
            product.name,
            product.brand,
            product.category,
            product.tech_specs.upper,
            product.tech_specs.mid,
            product.tech_specs.out,
          ]
            .join(" ")
            .toLowerCase();

          const words = haystack.split(/[\s/-]+/).filter(Boolean);
          const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
          let score = 0;

          for (const token of tokens) {
            if (haystack.includes(token)) score += 1;
            if (words.some((word) => word.startsWith(token))) score += 2;
          }

          return { product, score };
        })
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 6)
        .map(({ product }) => product)
    : [];
  const menProducts = products.filter((product) => product.category === "men");
  const womenProducts = products.filter((product) => product.category === "women");

  return (
    <div className="min-h-screen bg-white selection:bg-black selection:text-white font-sans overflow-x-hidden">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} searchResults={searchResults} />
      <CartSidebar />
      
      <AnimatePresence>
        {showMatchmaker && <ShoeMatchmaker onClose={() => setShowMatchmaker(false)} />}
      </AnimatePresence>

      <Hero onOpenQuiz={() => setShowMatchmaker(true)} />

      {searchQuery && (
        <section id="search-results" className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto">
          <SectionTitle title="Search" subtitle="Results." />
          {searchResults.length === 0 ? (
            <div className="bg-gray-50 rounded-2xl p-10 text-center text-gray-500">
              No products match "{searchQuery}" yet. Try a brand, model, or tech.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {searchResults.map((product) => (
                <ProductCard key={`search-${product.id}`} product={product} />
              ))}
            </div>
          )}
        </section>
      )}
      
      <section id="new-arrivals" className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto scroll-mt-20">
        <SectionTitle title="Selected" subtitle="Tech." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} anchorId={`product-${product.id}`} />
          ))}
        </div>
         <div className="mt-8 text-center md:hidden">
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold border-b border-black pb-1">View All <ArrowRight className="w-4 h-4" /></a>
         </div>
      </section>

      <section id="men" className="py-16 md:py-24 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionTitle title="Men's" subtitle="Performance." />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
             <div className="relative h-100 md:h-150 rounded-3xl overflow-hidden group">
                <img src="https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/21c91510918a40b8bc6ef789dbab18ed_9366/Sepatu_Adizero_EVO_SL_Hitam_JP7149_HM53.jpg" className="w-full h-full object-cover transition-transform duration-700 md:group-hover:scale-105" alt="Men Running"/>
                <div className="absolute inset-0 bg-black/10 md:group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">Performance</h3>
                    <p className="opacity-90 text-sm md:text-base">When human speed meets cutting-edge design.</p>
                </div>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 content-center">
                {menProducts.map((product) => (
                    // TAMBAHKAN ID DISINI JUGA (Optional, kalau produk muncul lagi)
                    // Note: ID HTML harus unik. Jika produk yang sama muncul 2x, scroll akan lari ke yang pertama.
                    // Untuk amannya, kita pasang ID hanya di "Selected Tech" (New Arrivals) atau pastikan unik.
                    // Kalau mau simpel, biarkan ID hanya ada di New Arrivals untuk demo ini.
                    <ProductCard key={product.id} product={product} anchorId={product.id > 3 ? `product-${product.id}` : undefined} />
                ))}
             </div>
          </div>
        </div>
      </section>

      <section id="women" className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto scroll-mt-20">
          <SectionTitle title="Women's" subtitle="Motion." />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
             {/* Note: Order classes are useful here to keep image on top on mobile if desired, or keep as is */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 content-center order-2 lg:order-1">
                {womenProducts.map((product) => (
                    <ProductCard key={product.id} product={product} anchorId={product.id > 3 ? `product-${product.id}` : undefined} />
                ))}
             </div>
             <div className="relative h-100 md:h-150 rounded-3xl overflow-hidden group order-1 lg:order-2">
                <img src="https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover transition-transform duration-700 md:group-hover:scale-105" alt="Women Running"/>
                <div className="absolute inset-0 bg-black/10 md:group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">Light Speed</h3>
                    <p className="opacity-90 text-sm md:text-base">Weightless comfort for every mile.</p>
                </div>
             </div>
          </div>
      </section>

      <section id="collections" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
            <div className="relative w-full h-[50vh] md:h-[70vh] rounded-4xl md:rounded-[3rem] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover brightness-75" alt="Collection Banner"/>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6">
                    <span className="text-xs md:text-sm font-bold tracking-[0.2em] mb-4 uppercase">Spring / Summer 2026</span>
                    <h2 className="text-4xl md:text-8xl font-bold tracking-tighter mb-6 md:mb-8">The Monochrome <br/> Series.</h2>
                    <button className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center gap-2 text-sm md:text-base">
                        Explore Campaign <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5"/>
                    </button>
                </div>
            </div>
        </div>
      </section>

       <footer className="bg-gray-900 py-16 md:py-24 text-white">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-[15vw] md:text-[12vw] font-bold text-gray-800 leading-none select-none">AURA.</h2>
            </div>
       </footer>
    </div>
  );
}
