'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ShoppingBag, Heart, User, Menu, X, ChevronDown, Sparkles, AlertCircle, Calendar, Phone, Globe, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

const Instagram = ({ className }: { className?: string }) => (
  <svg className={`${className} fill-none stroke-current`} strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

function HeaderContent() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { warning } = useToast();
  
  const headerRef = React.useRef<HTMLDivElement>(null);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Currency States
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [currency, setCurrency] = useState('US / USD');

  const formatPrice = (amount: number) => {
    const symbol = {
      'AE / AED': 'AED ',
      'GB / GBP': '£',
      'US / USD': '$',
      'EU / EUR': '€',
      'IN / INR': '₹',
    }[currency] || '$';

    const rate = {
      'AE / AED': 3.67,
      'GB / GBP': 0.78,
      'US / USD': 1.0,
      'EU / EUR': 0.92,
      'IN / INR': 83.5,
    }[currency] || 1.0;

    const converted = amount * rate;
    return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Booking Modal States
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [bookingType, setBookingType] = useState('Custom Jewellery');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const saved = localStorage.getItem('currency') || 'US / USD';
    setCurrency(saved);

    const handleOpenBooking = () => setIsBookingModalOpen(true);
    const handleOpenCart = () => setIsCartOpen(true);
    
    window.addEventListener('open-booking-modal', handleOpenBooking);
    window.addEventListener('open-cart-drawer', handleOpenCart);

    return () => {
      window.removeEventListener('open-booking-modal', handleOpenBooking);
      window.removeEventListener('open-cart-drawer', handleOpenCart);
    };
  }, []);

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail || !bookingDate) {
      warning("Please fill in all required fields.");
      return;
    }
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setIsBookingModalOpen(false);
      setBookingName('');
      setBookingEmail('');
      setBookingDate('');
    }, 4000);
  };

  return (
    <>
      {/* Top Banner Utility & Trust Bar */}
      <div className="w-full bg-[#121212] text-[#e7d3a2] text-[10px] sm:text-[11px] py-2 px-4 border-b border-gold/20 z-50 relative font-sans tracking-wider uppercase">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-2 text-center items-center">
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-gold-300">💫</span>
            <span>10k / 14k Gold • Moissanite 💎</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 md:border-x border-gold/15 py-1 md:py-0">
            <span className="text-emerald-400 font-bold">★ ★ ★ ★ ★</span>
            <span>RG’s Jewelry — 1,519 Followers • National City 👑</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-gold-300">📍</span>
            <span>2435 E Plaza Blvd, National City, CA 91950 📲</span>
          </div>
        </div>
      </div>

      <header ref={headerRef} className="sticky top-0 z-40 bg-[#fcfbf9]/80 backdrop-blur-xl border-b border-gold-400/20 transition-all duration-500 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* DESKTOP TWO-ROW HEADER LAYOUT */}
          <div className="hidden lg:flex flex-col">
            
            {/* ROW 1: Logo & Actions */}
            <div className="relative flex justify-between items-center py-5 border-b border-gold/5">
              
              {/* Left Side: Currency & Help */}
              <div className="flex items-center space-x-6">
                
                {/* Currency dropdown selector */}
                <div className="relative">
                  <button 
                    onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                    className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-semibold text-neutral-600 hover:text-gold-600 transition-colors uppercase"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    {currency}
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  {isCurrencyDropdownOpen && (
                    <div className="absolute left-0 mt-2.5 w-36 bg-[#fcfbf9] border border-gold/20 shadow-xl py-1.5 z-50 text-[10px] tracking-widest font-sans font-medium uppercase">
                      {['AE / AED', 'GB / GBP', 'US / USD', 'EU / EUR', 'IN / INR'].map((cur) => (
                        <button
                          key={cur}
                          onClick={() => {
                            setCurrency(cur);
                            localStorage.setItem('currency', cur);
                            window.dispatchEvent(new Event('currency-change'));
                            setIsCurrencyDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-gold-50 hover:text-gold-600 transition-colors flex justify-between items-center"
                        >
                          {cur}
                          {currency === cur && <Check className="h-3 w-3 text-gold-600" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Need Help link / Instagram */}
                <a 
                  href="https://instagram.com/rg.jewelry_sd"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-semibold text-neutral-600 hover:text-gold-600 transition-colors uppercase"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  @rg.jewelry_sd
                </a>
              </div>

              {/* Center Brand Logo Monogram */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <Link href="/" className="flex flex-col items-center group">
                  <img 
                    src="/assets/images/logo.png" 
                    alt="RG's Jewelry" 
                    className="h-16 w-16 rounded-full object-cover filter drop-shadow-md border border-gold-400/30 group-hover:scale-105 transition-transform"
                  />
                </Link>
              </div>

              {/* Right Side: Appointment Booking & Icons */}
              <div className="flex items-center space-x-6">
                
                {/* Search Bar Input Form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const target = e.currentTarget.elements.namedItem('search') as HTMLInputElement;
                    if (target?.value.trim()) {
                      router.push(`/products?search=${encodeURIComponent(target.value.trim())}`);
                    }
                  }}
                  className="relative hidden xl:flex items-center"
                >
                  <input
                    type="text"
                    name="search"
                    placeholder="Search Custom pieces..."
                    className="border border-gold/15 bg-[#fafbf9]/50 rounded-full py-1 pl-3 pr-8 text-[9px] font-sans tracking-wider w-40 focus:outline-none focus:border-gold-500 transition-all placeholder-neutral-400"
                  />
                  <button type="submit" className="absolute right-2 text-neutral-400 hover:text-gold-600 transition-colors">
                    <svg className="h-3 w-3 stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </button>
                </form>

                {/* Book Appointment button */}
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-semibold text-neutral-600 hover:text-gold-600 transition-colors uppercase"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Consultation
                </button>

                {/* Account / User */}
                <Link 
                  href="/profile"
                  className="text-neutral-700 hover:text-gold-500 transition-colors p-1"
                  title="Account"
                >
                  <User className="h-4.5 w-4.5" />
                </Link>

                {/* Wishlist */}
                <Link 
                  href="/profile?tab=wishlist" 
                  className="text-neutral-700 hover:text-gold-500 transition-colors p-1 relative"
                  title="Wishlist"
                >
                  <Heart className="h-4.5 w-4.5" />
                </Link>

                {/* Cart Bag */}
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className="text-neutral-700 hover:text-gold-500 transition-colors p-1 relative"
                  title="Shopping Bag"
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  {totalItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-[8px] font-semibold w-4 h-4 rounded-full flex items-center justify-center border border-[#fcfbf9]">
                      {totalItemsCount}
                    </span>
                  )}
                </button>
              </div>

            </div>

            {/* ROW 2: Horizontal centered menu links */}
            <nav className="flex justify-center space-x-8 text-[11px] font-sans font-semibold tracking-widest uppercase py-4 relative">
              <Link href="/products?category=custom" className="hover:text-gold-500 text-neutral-700 transition-colors py-1">Custom Grillz</Link>
              <Link href="/products?category=rings" className="hover:text-gold-500 text-neutral-700 transition-colors py-1">Rings</Link>
              <Link href="/products?category=necklaces" className="hover:text-gold-500 text-neutral-700 transition-colors py-1">Chains</Link>
              <Link href="/products?category=pendants" className="hover:text-gold-500 text-neutral-700 transition-colors py-1">Pendants</Link>
              <Link href="/products?category=custom" className="hover:text-gold-500 text-neutral-700 transition-colors py-1">Bespoke Luxury</Link>
              <Link href="/configurator" className="hover:text-gold-500 text-neutral-700 transition-colors py-1 font-bold text-gold-650 flex items-center gap-1"><Sparkles className="h-3 w-3 animate-pulse" /> Custom Studio</Link>
              <button onClick={() => setIsBookingModalOpen(true)} className="hover:text-gold-500 text-neutral-700 transition-colors py-1 cursor-pointer">Book Service</button>
            </nav>

          </div>

          {/* MOBILE NAVIGATION LAYOUT */}
          <div className="flex justify-between items-center h-20 lg:hidden">
            
            {/* Left: Mobile Drawer trigger */}
            <div className="flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-neutral-800 hover:text-gold-500 transition-colors p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Center Logo Monogram */}
            <div className="flex-1 flex justify-center">
              <Link href="/" className="flex items-center group">
                <img 
                  src="/assets/images/logo.png" 
                  alt="RG's Jewelry Logo" 
                  className="h-12 w-12 rounded-full object-cover mt-0.5 transition-transform group-hover:scale-105 border border-gold-400/20"
                />
              </Link>
            </div>

            {/* Right Side Cart Action */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="text-neutral-700 hover:text-gold-500 transition-colors p-1.5 relative"
                title="Shopping Bag"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-[9px] font-semibold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {totalItemsCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative w-4/5 max-w-sm bg-[#fcfbf9] h-full p-6 flex flex-col justify-between shadow-2xl border-r border-gold/10 animate-fade-in">
            <div>
              <div className="flex justify-between items-center pb-6 border-b border-gold/10">
                <span className="font-serif text-lg tracking-widest text-neutral-900">NAVIGATION</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-neutral-700">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="mt-8 space-y-5 text-xs font-sans tracking-widest uppercase font-medium">
                <Link href="/products?category=custom" onClick={() => setIsMobileMenuOpen(false)} className="block text-neutral-800 py-2 border-b border-gold/5">Custom Fine Jewelry</Link>
                <Link href="/products?category=rings" onClick={() => setIsMobileMenuOpen(false)} className="block text-neutral-800 py-2 border-b border-gold/5">Engagement Rings</Link>
                <Link href="/products?category=necklaces" onClick={() => setIsMobileMenuOpen(false)} className="block text-neutral-800 py-2 border-b border-gold/5">Luxury Time Pieces</Link>
                <Link href="/products?category=pendants" onClick={() => setIsMobileMenuOpen(false)} className="block text-neutral-800 py-2 border-b border-gold/5">Expert Repairs</Link>
                <Link href="/products?category=custom" onClick={() => setIsMobileMenuOpen(false)} className="block text-neutral-800 py-2 border-b border-gold/5">Custom Fine Jewelry</Link>
                <Link href="/configurator" onClick={() => setIsMobileMenuOpen(false)} className="block text-neutral-800 py-2 border-b border-gold/5 font-bold text-gold-650">Custom Studio</Link>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsBookingModalOpen(true);
                  }} 
                  className="block w-full text-left text-neutral-800 py-2 border-b border-gold/5 uppercase tracking-widest font-medium cursor-pointer"
                >
                  Book Service / DM Quote
                </button>
                
                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-neutral-800 py-2 border-b border-gold/5"
                >
                  My Account
                </Link>
              </nav>
            </div>
            <div className="pt-6 border-t border-gold/10">
              <span className="font-serif text-sm tracking-widest text-neutral-800 block">RG’S JEWELRY</span>
              <span className="text-[10px] text-gold-600 font-sans tracking-wider mt-0.5 block font-bold">10k / 14k Gold 💫 • Moissanite 💎</span>
              <span className="text-[9px] text-neutral-400 font-mono tracking-wider mt-0.5 block">2435 E Plaza Blvd, National City, CA</span>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-[#fcfbf9] h-full flex flex-col justify-between shadow-2xl border-l border-gold/20">
            
            {/* Header */}
            <div className="p-6 border-b border-gold/10 flex justify-between items-center bg-[#faf8f5]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-gold-500" />
                <span className="font-serif text-lg tracking-widest text-neutral-900 uppercase">Shopping Bag</span>
                <span className="text-xs text-neutral-400 font-sans font-medium">({totalItemsCount})</span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-neutral-500 hover:text-neutral-800 transition-colors p-1">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 font-sans py-12">
                  <span className="text-4xl">🛍️</span>
                  <p className="text-xs text-neutral-400 tracking-wider uppercase font-semibold">Your bag is empty</p>
                  <p className="text-[11px] text-neutral-500 font-light max-w-xs leading-relaxed">Add pieces from our curated collections, or submit a custom commission request to our design room.</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); router.push('/products'); }}
                    className="px-6 py-2.5 text-[9px] uppercase font-bold tracking-widest border border-gold-300 text-gold-600 hover:bg-gold-50 transition-colors rounded-sm cursor-pointer"
                  >
                    Browse Collections
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => {
                    const itemTitle = item.customConfig ? `Custom ${item.customConfig.category}` : (item.productTitle || 'Jewelry Piece');
                    const itemImage = item.customConfig ? (item.customConfig.diamond?.imageUrl || item.productImage || '/assets/images/500288698_1229972801842035_6145526371360903892_n.jpg') : (item.productImage || '/assets/images/500288698_1229972801842035_6145526371360903892_n.jpg');
                    const itemSubtitle = item.customConfig ? `${item.customConfig.metal} • ${item.customConfig.setting}` : (item.diamondSpec || '');
                    return (
                      <div key={item.id} className="flex gap-4 border-b border-neutral-100 pb-4 relative group font-sans">
                        <div className="w-16 h-16 bg-neutral-50 rounded-sm border border-neutral-100 flex-shrink-0 overflow-hidden relative">
                          <img src={itemImage} alt={itemTitle} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 text-left flex flex-col justify-between">
                          <div>
                            <h4 className="text-[11px] font-bold text-neutral-800 uppercase tracking-wider leading-tight">{itemTitle}</h4>
                            <p className="text-[9px] text-neutral-400 mt-1 uppercase tracking-wide font-mono font-medium">{itemSubtitle}</p>
                          </div>
                          <div className="flex justify-between items-center mt-2">
                            <div className="flex items-center border border-neutral-200 rounded-sm overflow-hidden bg-white">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-0.5 text-neutral-500 hover:bg-neutral-50 text-[10px] font-bold">-</button>
                              <span className="px-3 py-0.5 text-[9px] font-semibold text-neutral-800 border-x border-neutral-200">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-0.5 text-neutral-500 hover:bg-neutral-50 text-[10px] font-bold">+</button>
                            </div>
                            <span className="text-[11px] font-bold text-neutral-900 font-serif">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="absolute top-0 right-0 text-neutral-400 hover:text-red-500 transition-colors p-1"
                          title="Remove item"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Checkout Area */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gold-200/25 bg-[#faf8f5] space-y-4 font-sans">
                <div className="flex justify-between items-center text-xs uppercase tracking-wider">
                  <span className="font-semibold text-neutral-500">Subtotal</span>
                  <span className="font-bold text-neutral-900 font-serif text-sm">{formatPrice(cartTotal)}</span>
                </div>
                <p className="text-[9px] text-neutral-400 leading-relaxed text-left">Worldwide shipping, secure handling, and signature luxury packaging are included with all orders.</p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button 
                    onClick={() => { setIsCartOpen(false); router.push('/checkout'); }}
                    className="py-3 text-[9px] uppercase font-bold tracking-widest gold-gradient text-white hover:gold-gradient-hover transition-all duration-300 rounded-sm shadow-md cursor-pointer text-center"
                  >
                    Secure Checkout
                  </button>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="py-3 text-[9px] uppercase font-bold tracking-widest border border-neutral-300 text-neutral-600 hover:bg-white transition-colors rounded-sm cursor-pointer text-center"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Appointment Booking Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setIsBookingModalOpen(false)} />
          <div className="relative w-full max-w-md bg-[#fcfbf9] border border-gold-400/20 p-6 sm:p-8 rounded-2xl shadow-2xl z-10 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
            
            {/* Close Button */}
            <button 
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-900 transition-colors p-1"
            >
              <X className="h-5.5 w-5.5" />
            </button>
 
            {bookingSuccess ? (
              <div className="py-8 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-gold-50 border border-gold-300 rounded-full flex items-center justify-center mx-auto text-gold-600">
                  <Check className="h-8 w-8 stroke-[2.5]" />
                </div>
                <h3 className="font-serif text-2xl uppercase tracking-wider text-neutral-900">Consultation Scheduled</h3>
                <div className="text-xs text-neutral-600 font-sans leading-relaxed max-w-sm mx-auto space-y-1.5">
                  <p className="font-bold">Thank you, {bookingName}.</p>
                  <p>RG’s Jewelry and our studio concierge will review your inquiry and reach out to you at <span className="underline">{bookingEmail}</span> with your appointment confirmation shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="border-b border-gold-300/20 pb-4 space-y-1 text-center">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gold-600 font-bold block">Exclusive Design Session</span>
                  <h3 className="font-serif text-2xl uppercase tracking-wider text-neutral-950">Book an Appointment / Quote</h3>
                  <p className="text-[11px] text-neutral-400 font-sans mt-1">Visit our studio at 2435 E Plaza Blvd, National City, CA 91950 or request a custom quote.</p>
                </div>
 
                <div className="space-y-4 text-xs font-sans">
                  
                  {/* Service Type Selection */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block text-left">Consultation / Service Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'Custom Fine Jewelry', 
                        'Engagement Rings', 
                        'Luxury Time Pieces', 
                        'Expert Repairs', 
                        'Bespoke Commissions', 
                        'Custom Grillz'
                      ].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setBookingType(t)}
                          className={`py-2 px-3 text-[9px] tracking-wider uppercase font-bold border transition-all duration-300 rounded-md cursor-pointer ${
                            bookingType === t
                              ? 'border-gold-400 text-gold-600 bg-gold-50/50'
                              : 'border-neutral-200 text-neutral-450 hover:border-neutral-350 hover:text-neutral-700'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1 text-left">
                      <label htmlFor="booking-date" className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block">Preferred Date</label>
                      <input 
                        type="date" 
                        id="booking-date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-white border border-neutral-200 px-3 py-2 focus:border-gold-400 focus:outline-none rounded-md"
                        required
                      />
                    </div>
                    <div className="space-y-1 text-left">
                      <label htmlFor="booking-time" className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block">Preferred Time</label>
                      <select 
                        id="booking-time"
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-white border border-neutral-200 px-3 py-2.5 focus:border-gold-400 focus:outline-none rounded-md"
                      >
                        <option>10:00 AM</option>
                        <option>11:00 AM</option>
                        <option>01:00 PM</option>
                        <option>03:00 PM</option>
                        <option>05:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="booking-name" className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block">Your Name</label>
                    <input 
                      type="text" 
                      id="booking-name"
                      placeholder="e.g. John Doe"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className="w-full bg-white border border-neutral-200 px-3.5 py-2 focus:border-gold-400 focus:outline-none rounded-md"
                      required
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="booking-email" className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block">Email Address</label>
                    <input 
                      type="email" 
                      id="booking-email"
                      placeholder="e.g. name@example.com"
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      className="w-full bg-white border border-neutral-200 px-3.5 py-2 focus:border-gold-400 focus:outline-none rounded-md"
                      required
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 text-[10px] tracking-widest font-bold uppercase gold-gradient text-white hover:gold-gradient-hover transition-all duration-300 rounded-md cursor-pointer mt-4"
                >
                  Schedule Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default function Header() {
  return (
    <Suspense fallback={
      <div className="h-20 bg-[#fcfbf9] border-b border-gold-400/20 flex items-center justify-center text-xs tracking-widest text-neutral-400 uppercase font-sans">
        Loading navigation...
      </div>
    }>
      <HeaderContent />
    </Suspense>
  );
}
