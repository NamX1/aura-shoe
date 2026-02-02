"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useCart } from '@/app/store/useCart';

const navLinks = [
  { name: "New Arrivals", href: "#new-arrivals" },
  { name: "Men", href: "#men" },
  { name: "Women", href: "#women" },
  { name: "Collections", href: "#collections" },
];

type NavbarProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchResults: {
    id: number;
    name: string;
    brand: string;
    price: string;
    image: string;
  }[];
};

export default function Navbar({ searchQuery, onSearchChange, searchResults }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const cart = useCart((state) => state.cart);
  const setCartOpen = useCart((state) => state.setCartOpen);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-3 md:py-4 shadow-sm' 
            : 'bg-transparent py-4 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="shrink-0 z-50">
            <a href="/" className="text-xl md:text-2xl font-bold tracking-tighter text-gray-900 select-none">
              AURA.
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-gray-500 hover:text-black transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-4 md:space-x-6 z-50">
            <div className="relative hidden md:block">
              <button
                type="button"
                className="hover:scale-110 transition-transform"
                onClick={() => setIsSearchOpen((prev) => !prev)}
              >
                <Search className="w-5 h-5 text-gray-600" />
              </button>
              {isSearchOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 rounded-2xl shadow-lg p-3">
                  <div className="flex items-center gap-2">
                    <Search className="w-4 h-4 text-gray-400" />
                    <input
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Search shoes or brands"
                      className="w-full text-sm outline-none placeholder:text-gray-400"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => onSearchChange("")}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  {searchQuery && (
                    <div className="mt-3 max-h-96 overflow-y-auto pr-1 space-y-2">
                      {searchResults.length === 0 ? (
                        <div className="text-xs text-gray-400 px-1 py-2">
                          No matches yet. Try a brand or tech name.
                        </div>
                      ) : (
                        searchResults.map((item) => (
                          <a
                            key={item.id}
                            href={`#product-${item.id}`}
                            className="flex items-center gap-3 rounded-xl border border-gray-100 p-2 hover:border-black/20 hover:bg-gray-50 transition-colors"
                          >
                            <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
                              <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-900 leading-tight">{item.name}</p>
                              <p className="text-[11px] text-gray-500">{item.brand}</p>
                            </div>
                            <span className="text-[11px] font-semibold text-gray-700">{item.price}</span>
                          </a>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative cursor-pointer hover:scale-110 transition-transform"
            >
              <ShoppingBag className="w-5 h-5 text-gray-600" />
              {itemCount > 0 ? (
                <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 bg-red-500 text-white text-[10px] leading-4 rounded-full text-center font-bold">
                  {itemCount}
                </span>
              ) : (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </button>
            
            {/* Mobile Toggle Button */}
            <button className="md:hidden p-1" onClick={() => setIsMobileOpen(!isMobileOpen)}>
              {isMobileOpen ? <X className="w-6 h-6 text-gray-900" /> : <Menu className="w-6 h-6 text-gray-900" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col"
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search shoes or brands"
                  className="w-full text-sm outline-none placeholder:text-gray-400 bg-transparent"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <div className="mt-3 space-y-2">
                  {searchResults.length === 0 ? (
                    <div className="text-xs text-gray-400 px-1">
                      No matches yet. Try a brand or tech name.
                    </div>
                  ) : (
                    searchResults.map((item) => (
                      <a
                        key={item.id}
                        href={`#product-${item.id}`}
                        className="flex items-center gap-3 rounded-xl border border-gray-100 p-2 hover:border-black/20 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsMobileOpen(false)}
                      >
                        <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900 leading-tight">{item.name}</p>
                          <p className="text-[11px] text-gray-500">{item.brand}</p>
                        </div>
                        <span className="text-[11px] font-semibold text-gray-700">{item.price}</span>
                      </a>
                    ))
                  )}
                </div>
              )}
            </div>
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  href={link.href}
                  className="text-4xl font-bold text-gray-900 tracking-tight pb-4 border-b border-gray-100"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            
            <div className="mt-auto mb-10">
                <button className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg">
                    Sign In
                </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
