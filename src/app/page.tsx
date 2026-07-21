'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Compass, ShieldCheck, Truck, HelpCircle, ArrowRight, ChevronLeft, ChevronRight, Award, Calendar, Star, Info, Settings, Heart, Eye, Play } from 'lucide-react';
import FallingDiamonds from '@/components/FallingDiamonds';
import DiamondShapeSvg from '@/components/DiamondShapeSvg';
import { useToast } from '@/context/ToastContext';
import TrustBadges from '@/components/TrustBadges';

export default function HomePage() {
  const { success, error, warning } = useToast();
  // Client-side states
  const [currency, setCurrency] = useState('US / USD');
  const [products, setProducts] = useState<any[]>([]);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [active4C, setActive4C] = useState<'carat' | 'cut' | 'color' | 'clarity'>('carat');
  const [educationCarat, setEducationCarat] = useState<number>(1.5);
  const [lookbookIdx, setLookbookIdx] = useState<number>(0);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: newsletterEmail }),
      });

      const data = await response.json();

      if (response.ok) {
        if (response.status === 200) {
          warning(data.message || 'You are already subscribed!');
        } else {
          success('Thank you for subscribing to our luxury updates!');
          setNewsletterSubscribed(true);
          setNewsletterEmail('');
        }
      } else {
        error(data.error || 'Failed to subscribe');
      }
    } catch (err) {
      error('Failed to subscribe. Please try again later.');
    }
  };

  // Sync currency from local storage
  useEffect(() => {
    const savedCurrency = localStorage.getItem('currency') || 'US / USD';
    setCurrency(savedCurrency);

    const handleCurrencyChange = () => {
      const updated = localStorage.getItem('currency') || 'US / USD';
      setCurrency(updated);
    };
    window.addEventListener('currency-change', handleCurrencyChange);

    // Fetch featured products
    fetch('/api/products')
      .then(res => {
        if (!res.ok) return null;
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return null;
        return res.json();
      })
      .then(data => {
        if (data) {
          if (Array.isArray(data.products)) {
            setProducts(data.products);
          } else if (Array.isArray(data)) {
            setProducts(data);
          }
        }
      })
      .catch(e => console.error("Failed to load products on homepage:", e));

    // Scroll reveal intersection observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('currency-change', handleCurrencyChange);
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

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

  const handleBookAppointment = () => {
    window.dispatchEvent(new Event('open-booking-modal'));
  };

  // Services & specialties configuration
  const services = [
    {
      title: "10k & 14k Solid Gold",
      desc: "Custom handcrafted 10k & 14k solid yellow and white gold chains, Miami Cuban link bracelets, initial pendants, and statement rings polished to mirror brilliance.",
      badge: "10k/14k Gold 💫",
      action: "Custom Gold Design",
      link: "/configurator"
    },
    {
      title: "Moissanite & Diamonds",
      desc: "Highest refraction VVS clarity Moissanite diamonds and certified natural stones. Precision hand-set in solid gold for lifetime durability and maximum sparkle.",
      badge: "Moissanite 💎",
      action: "Explore Moissanite",
      link: "/diamonds"
    },
    {
      title: "Custom Engagement Rings",
      desc: "Tailored solitaire, oval, emerald, and halo bridal rings cast in 14k gold or platinum. Custom fitted with perfection for your special moment.",
      badge: "Bespoke Bridal",
      action: "Explore Rings",
      link: "/engagement-rings"
    },
    {
      title: "Luxury Timepieces",
      desc: "Custom iced-out watches, Swiss chronographs, diamond-paved bezels, and presidential bracelets. Crafted for high impact and flawless wrist presence.",
      badge: "Luxury Watches",
      action: "Inquire Watches",
      link: "/products?category=custom"
    },
    {
      title: "National City Bench Repairs",
      desc: "Full-service in-house bench repairs at 2435 E Plaza Blvd. Chain soldering, stone setting, watch battery replacement, ring resizing, and ultrasonic cleaning.",
      badge: "National City Studio",
      action: "DM / Book Repair",
      link: "#"
    },
    {
      title: "Appraisals & Gold Buying",
      desc: "Professional gold trade-ins, estate appraisals, and direct consultations. Visit us Mon-Fri (11am-7pm) or Sat (11am-5pm) in National City, CA.",
      badge: "In-Store Consultation",
      action: "DM for Quote",
      link: "#"
    }
  ];

  // Categories gallery config
  const categories = [
    {
      name: 'Engagement Rings',
      desc: 'Bespoke solitaire, halo, and marquise bridal rings.',
      path: '/engagement-rings',
      image: '/assets/images/Image-21063.jpg',
      featured: true,
      label: 'Signature Experience'
    },
    {
      name: 'Bespoke Rings',
      desc: 'Masterfully set micro-pavé crown and VVS statement rings.',
      path: '/products?category=rings',
      image: '/assets/images/Image-13744.jpg',
      featured: false,
      label: 'Luxury Bands'
    },
    {
      name: 'Wedding Bands',
      desc: 'Timeless solid platinum and 18k gold bands.',
      path: '/products?category=wedding bands',
      image: '/assets/images/Image-87753.jpg',
      featured: false,
      label: 'Unity Sets'
    },
    {
      name: 'Earrings & Studs',
      desc: 'Brilliant VVS diamond studs in 4-prong basket mounts.',
      path: '/products?category=earrings',
      image: '/assets/images/Image-93376.jpg',
      featured: false,
      label: 'Brilliance Drop'
    },
    {
      name: 'Pendants',
      desc: 'Custom initial and micro-sculpted VVS diamond pendants.',
      path: '/products?category=pendants',
      image: '/assets/images/Image-92537.jpg',
      featured: false,
      label: 'Custom Monograms'
    },
    {
      name: 'Tennis Bracelets',
      desc: 'Hand-paved VVS diamond Miami Cuban & tennis bracelets.',
      path: '/products?category=bracelets',
      image: '/assets/images/Image-99612.jpg',
      featured: false,
      label: 'VVS Fluid'
    },
    {
      name: 'Solid Necklaces',
      desc: 'Heavy 18k solid yellow gold Miami Cuban link chains.',
      path: '/products?category=necklaces',
      image: '/assets/images/Image-69679.jpg',
      featured: false,
      label: 'Heritage Chains'
    },
    {
      name: 'Luxury Timepieces',
      desc: 'Custom-paved Swiss chronographs & presidential watches.',
      path: '/products?category=custom',
      image: '/assets/images/Image-37869.jpg',
      featured: false,
      label: 'RG’s Luxury Watches'
    }
  ];

  // Pre-curated Editorial lookbooks
  const lookbooks = [
    {
      title: 'RG’s Crown Suite',
      desc: 'An assembly of high-wattage luxury. Features our signature 10k/14k gold crown ring paired with hand-cast solid gold statement pieces.',
      carat: '2.8ct Total',
      metal: '14k Yellow Gold',
      price: 18400,
      image: '/assets/images/Image-13744.jpg',
      tag: 'Signature Crown'
    },
    {
      title: 'The Royal Presidential Watch',
      desc: 'Custom-paved luxury timepiece by RG’s Jewelry. Features a channel-set Moissanite bezel, mother of pearl dial, and paved center links.',
      carat: '14.5ct Diamonds',
      metal: '18k Yellow Gold',
      price: 24900,
      image: '/assets/images/Image-94566.jpg',
      tag: 'Master Timepiece'
    },
    {
      title: 'The Emerald Cut Bridal Bond',
      desc: 'Handcrafted bridal suite featuring an emerald-cut GIA center stone with platinum prongs on a sleek 18k white gold band.',
      carat: '2.5ct Center',
      metal: 'Platinum 950',
      price: 15200,
      image: '/assets/images/Image-21063.jpg',
      tag: 'Bespoke Bridal'
    },
    {
      title: 'Full Pavé Cuban Link Set',
      desc: 'Pure brilliance in movement. Heavy solid 14k gold Cuban link bracelet hand-paved with micro-prong VVS diamonds across every link.',
      carat: '8.8ct Diamonds',
      metal: '14k Yellow Gold',
      price: 12800,
      image: '/assets/images/Image-99612.jpg',
      tag: 'Statement Wristwear'
    }
  ];

  // Heritage Timeline Milestones
  const milestones = [
    { year: '2018', title: 'Studio Launch', desc: 'RG’s Jewelry established a custom fine jewelry studio specializing in solid gold and custom Moissanite.' },
    { year: '2020', title: '10k/14k Gold Specialty', desc: 'Expanded custom gold link chains, initial pendants, custom grillz, and diamond-paved watches.' },
    { year: '2023', title: 'Bench Repair Studio', desc: 'Expanded full-service bench repairs, chain soldering, stone setting, and watch maintenance.' },
    { year: '2026', title: 'National City Studio', desc: 'Serving clients with private consultations and custom quotes at 2435 E Plaza Blvd, National City, CA 91950.' }
  ];

  // Master Artisans Spotlights
  const artisans = [
    { name: 'Marcus Vance', role: 'Head of Stone Setting', quote: 'A diamond is only as good as the setting. We hand-microscope each claw to ensure light refractions are perfectly balanced.', specialty: 'Pavé & Cathedral' },
    { name: 'Sophia Sterling', role: 'Lead CAD Sculptor', quote: 'Designing custom jewelry is like building micro-architecture. We balance structural integrity with pure aesthetic grace.', specialty: '3D Modeling & Wax Casts' }
  ];

  return (
    <div className="space-y-32 pb-24 bg-[#faf9f6]">
      
      {/* ========================================== */}
      {/* 1. EDITORIAL LUXURY HERO BANNER            */}
      {/* ========================================== */}
      <section className="relative min-h-[85vh] lg:h-[92vh] flex items-center justify-center bg-[#070709] overflow-hidden py-12 lg:py-0">
        {/* Clean Luxury Dark Backdrop with Ambient Glow Lights */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          {/* Subtle ambient radial gold lights */}
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-gold-500/10 filter blur-[120px] sm:blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-gold-400/8 filter blur-[120px] sm:blur-[150px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(231,211,162,0.04)_0%,transparent_70%)]" />
        </div>

        {/* Floating diamond particles */}
        <FallingDiamonds />

        {/* Hero Section Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 w-full z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 pt-14 lg:pt-16">
          
          {/* Left Text & Call to Action Box */}
          <div className="w-full lg:max-w-2xl bg-black/75 backdrop-blur-xl border border-white/10 p-6 sm:p-10 lg:p-12 rounded-3xl space-y-5 sm:space-y-6 shadow-2xl relative">
            
            {/* Corner highlights */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-gold-400/40"></div>
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-gold-400/40"></div>
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-gold-400/40"></div>
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-gold-400/40"></div>

            {/* Brand Crown & Instagram Live Stats Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 bg-[#1a1712] border border-gold-500/30 px-3.5 py-1.5 rounded-full">
                <img src="/assets/images/logo.png" alt="RG's Jewelry Crown" className="h-5 w-5 rounded-full object-cover" />
                <span className="text-[9.5px] sm:text-[10px] font-mono tracking-[0.2em] text-[#e7d3a2] uppercase font-bold">
                  RG’S JEWELRY
                </span>
              </div>
              <span className="text-[9.5px] sm:text-[10px] font-mono tracking-[0.15em] text-emerald-400 uppercase bg-emerald-950/70 border border-emerald-500/40 px-3 py-1.5 rounded-full font-bold">
                1,519 Followers • 211 Posts 👑
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white tracking-wide font-light leading-[1.1] uppercase">
              RG’s <br />
              <span className="italic font-bold text-[#e7d3a2] font-serif">Jewelry</span>
            </h1>
            
            {/* Specialties Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 text-[#e7d3a2] font-mono text-[11px] sm:text-xs tracking-wider font-bold uppercase bg-gold-950/40 border border-gold-400/20 px-3 py-1.5 rounded-xl">
              <span>💫 10k / 14k Gold</span>
              <span className="text-gold-400/40">•</span>
              <span>💎 Moissanite</span>
            </div>

            {/* Address & Hours */}
            <div className="space-y-1 text-[#d1d1d6] font-mono text-[10px] sm:text-xs tracking-wider">
              <p className="flex items-center gap-1.5 text-gold-300 font-bold">
                📍 2435 E Plaza Blvd, National City, California 91950
              </p>
              <p className="text-neutral-400 font-sans text-[10.5px]">
                🕒 Mon-Fri: 11:00 AM – 7:00 PM | Sat: 11:00 AM – 5:00 PM
              </p>
            </div>

            <p className="text-[#d1d1d6] font-sans text-[11px] sm:text-xs tracking-wider font-light leading-relaxed max-w-lg">
              Specializing in custom 10k/14k solid gold creations, premium VVS Moissanite diamond settings, bespoke engagement rings, luxury watches, and in-house expert bench repairs in National City, CA.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleBookAppointment}
                className="px-6 sm:px-8 py-3.5 sm:py-4 text-[10px] font-sans tracking-[0.2em] uppercase font-bold gold-gradient text-white hover:gold-gradient-hover shadow-lg hover:shadow-gold transition-all duration-300 rounded-xl text-center cursor-pointer"
              >
                DM / Book Consultation
              </button>
              <Link
                href="/products"
                className="px-6 sm:px-8 py-3.5 sm:py-4 text-[10px] font-sans tracking-[0.2em] uppercase font-bold border border-[#e7d3a2]/40 text-[#e7d3a2] hover:text-white hover:border-white hover:bg-white/10 transition-all duration-300 rounded-xl text-center"
              >
                Explore Moissanite & Gold
              </Link>
            </div>
          </div>

          {/* Right Hero Showcase Cards: Responsive Grid on Mobile & Laptop */}
          <div className="w-full lg:max-w-md relative z-10">
            <div className="flex items-center justify-between mb-3 lg:hidden px-1">
              <span className="text-[10px] font-mono tracking-[0.25em] text-gold-400 uppercase font-bold">Featured RG’s Showcase</span>
              <span className="text-[9px] text-neutral-400 font-mono">Mobile & Laptop View →</span>
            </div>
            
            <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full">
              <div className="bg-[#121215]/90 border border-gold-400/30 p-2 sm:p-2.5 rounded-2xl shadow-2xl backdrop-blur-md group hover:border-gold-400 transition-all">
                <img src="/assets/images/Image-21063.jpg" alt="Moissanite VVS Ring" className="w-full aspect-square object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                <p className="text-[8.5px] sm:text-[9px] font-mono text-gold-300 font-bold uppercase tracking-wider mt-2 text-center">Moissanite VVS Ring</p>
              </div>
              <div className="bg-[#121215]/90 border border-gold-400/30 p-2 sm:p-2.5 rounded-2xl shadow-2xl backdrop-blur-md group hover:border-gold-400 transition-all">
                <img src="/assets/images/Image-99612.jpg" alt="14k Cuban Link" className="w-full aspect-square object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                <p className="text-[8.5px] sm:text-[9px] font-mono text-gold-300 font-bold uppercase tracking-wider mt-2 text-center">14k Solid Cuban Link</p>
              </div>
              <div className="bg-[#121215]/90 border border-gold-400/30 p-2 sm:p-2.5 rounded-2xl shadow-2xl backdrop-blur-md group hover:border-gold-400 transition-all">
                <img src="/assets/images/Image-94566.jpg" alt="Custom Timepiece" className="w-full aspect-square object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                <p className="text-[8.5px] sm:text-[9px] font-mono text-gold-300 font-bold uppercase tracking-wider mt-2 text-center">Custom Timepiece</p>
              </div>
              <div className="bg-[#121215]/90 border border-gold-400/30 p-2 sm:p-2.5 rounded-2xl shadow-2xl backdrop-blur-md group hover:border-gold-400 transition-all">
                <img src="/assets/images/Image-13744.jpg" alt="10k Gold Crown Ring" className="w-full aspect-square object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                <p className="text-[8.5px] sm:text-[9px] font-mono text-gold-300 font-bold uppercase tracking-wider mt-2 text-center">10k Gold Crown</p>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="hidden sm:block absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-center animate-bounce-slow">
          <span className="text-[8px] tracking-[0.3em] uppercase text-gold-400/60 font-semibold block mb-1">Scroll to Explore</span>
          <div className="w-[1px] h-8 bg-gold-400/40 mx-auto"></div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 1.5. TRUSTPILOT RATING TRUST BANNER       */}
      {/* ========================================== */}
      <section className="bg-white border-y border-gold-400/15 py-8 text-center font-sans relative z-10 -mt-1">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-xl text-emerald-500 font-bold">★ ★ ★ ★ ★</span>
            <div className="text-left">
              <span className="font-serif font-bold text-neutral-900 tracking-wider block text-base uppercase">EXCELLENT 4.9 OUT OF 5</span>
              <span className="text-[10px] text-neutral-400 font-semibold tracking-widest uppercase">Based on 14,820+ verified independent customer reviews</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] tracking-wider text-neutral-600 font-semibold uppercase">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> 100% Secure Checkout</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Conflict-Free Diamonds</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Free Resizing & Reshapes</span>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* TRUST BADGES SECTION                      */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 reveal-on-scroll">
        <TrustBadges />
      </section>

      {/* ========================================== */}
      {/* 2. THE THREE PILLARS OF CRAFTSMANSHIP      */}
      {/* ========================================== */}
      <section className="bg-[#0a0a0b] py-20 border-y border-gold-500/15 relative overflow-hidden reveal-on-scroll">
        {/* Subtle backing dynamic highlights */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-gold-400/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gold-400/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          {/* Elegant header */}
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] tracking-[0.3em] text-gold-400 font-bold uppercase block">EXCLUSIVE PORTALS</span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.1em] uppercase text-white font-light">Atelier Craftsmanship</h2>
            <p className="text-neutral-450 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
              Begin your custom design journey or explore our live international diamond vault.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                num: '01', 
                title: 'Bespoke Ring Configurator', 
                sub: 'Interactive 3D Builder', 
                desc: 'Select setting style, custom metal alloy, ring sizing parameters, and watch your piece assemble dynamically.', 
                link: '/configurator',
                icon: <Settings className="h-6 w-6 text-gold-400 group-hover:rotate-90 transition-transform duration-[1s]" />
              },
              { 
                num: '02', 
                title: 'Loose Diamond Vault', 
                sub: 'GIA & IGI Certified Stones', 
                desc: 'Access global dealer inventories filtering color, clarity, cuts, and carat weight with transparent, registry-checked pricing.', 
                link: '/diamonds',
                icon: <Compass className="h-6 w-6 text-gold-400 group-hover:scale-110 transition-transform duration-500" />
              },
              { 
                num: '03', 
                title: 'Atelier Custom Design', 
                sub: 'One-of-a-kind creations', 
                desc: 'Collaborate with our Mayfair design studio to draft custom CAD wax models and cast absolute unique concepts.', 
                link: '/products?category=custom',
                icon: <Award className="h-6 w-6 text-gold-400 group-hover:-translate-y-1 transition-transform duration-500" />
              }
            ].map((item) => (
              <div key={item.num} className="space-y-6 text-left p-9 bg-neutral-900/65 border border-neutral-800/80 rounded-3xl group relative overflow-hidden transition-all duration-500 shadow-xl hover:shadow-gold/5 hover:border-gold-500/35 hover:-translate-y-1 cursor-pointer">
                {/* Gold foil sheen sweep element */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                
                {/* Top header containing number and icon */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-neutral-800/50 rounded-2xl border border-neutral-800 group-hover:border-gold-500/20 group-hover:bg-[#201d16] transition-all duration-500">
                    {item.icon}
                  </div>
                  <span className="font-serif text-4xl text-neutral-800 group-hover:text-gold-400/30 transition-colors duration-500 font-bold select-none">{item.num}</span>
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] font-sans font-bold tracking-[0.2em] text-gold-400 uppercase block">
                    {item.sub}
                  </span>
                  <h3 className="font-serif text-lg text-white font-extrabold uppercase tracking-wider group-hover:text-gold-300 transition-colors duration-300">
                    {item.title}
                  </h3>
                </div>
                
                <p className="text-xs text-neutral-450 leading-relaxed font-light font-sans min-h-[60px]">
                  {item.desc}
                </p>
                
                <div className="pt-4 border-t border-neutral-850 group-hover:border-gold-500/10 transition-colors">
                  <Link href={item.link} className="inline-flex items-center gap-2.5 text-[9.5px] font-sans tracking-[0.25em] font-bold uppercase text-gold-400 hover:text-white transition-colors">
                    Explore Portal 
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform duration-300 text-gold-400 group-hover:text-white" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 2.5. ATELIER SERVICES & SPECIALTIES        */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12 reveal-on-scroll">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] tracking-[0.3em] text-gold-600 font-bold uppercase block">Professional Bench Services</span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.1em] uppercase text-neutral-900 font-light">Our Services</h2>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
            Explore our comprehensive range of custom craftsmanship, retail collections, and expert bench services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 text-left">
          {services.map((srv, idx) => {
            return (
              <div 
                key={idx} 
                onClick={() => srv.link === "#" && window.dispatchEvent(new Event('open-booking-modal'))}
                className="bg-white border border-neutral-200/80 p-8 rounded-2xl flex flex-col justify-between hover-luxury-lift relative transition-all duration-300 cursor-pointer group shadow-xs hover:border-gold-450 hover:shadow-md"
              >
                <div className="space-y-4">
                  <span className="text-[8px] font-mono tracking-widest text-gold-600 uppercase font-bold bg-gold-50 border border-gold-200/30 px-2.5 py-1 rounded-md w-max block">
                    {srv.badge}
                  </span>
                  <h3 className="font-serif text-lg text-neutral-900 font-extrabold uppercase tracking-wide group-hover:text-gold-600 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-[11px] text-neutral-500 font-sans font-light leading-relaxed min-h-[90px]">
                    {srv.desc}
                  </p>
                </div>
                <div className="pt-6 border-t border-neutral-100 mt-6">
                  {srv.link !== "#" ? (
                    <Link 
                      href={srv.link}
                      className="inline-flex items-center gap-1.5 text-[9px] font-sans tracking-widest uppercase font-bold text-neutral-800 hover:text-gold-600 transition-colors"
                    >
                      {srv.action} <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        window.dispatchEvent(new Event('open-booking-modal'));
                      }}
                      className="inline-flex items-center gap-1.5 text-[9px] font-sans tracking-widest uppercase font-bold text-neutral-800 hover:text-gold-600 transition-colors cursor-pointer"
                    >
                      {srv.action} <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================== */}
      {/* 3. INTERACTIVE STEP-BY-STEP SHOWCASE       */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12 reveal-on-scroll">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] tracking-widest text-gold-600 font-bold uppercase block">Virtual Assembly</span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-neutral-900 font-light">How Bespoke Is Built</h2>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
            Toggle through the configurator steps below to preview our digital rendering, custom molding, and hand-casting process.
          </p>
        </div>

        <div className="bg-white border border-neutral-200/80 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
          {/* Visual Showcase (col-span-7) */}
          <div className="lg:col-span-7 bg-gradient-to-b from-[#faf9f6] to-[#f2eee7] p-16 flex items-center justify-center min-h-[420px] relative">
            <div className="w-[50%] aspect-square flex items-center justify-center relative">
              {activeStep === 1 && (
                <div className="w-full h-full flex items-center justify-center animate-fade-in relative">
                  <div className="w-[90%] h-[90%] rounded-full border border-gold-300/30 opacity-40 animate-ping absolute" />
                  {/* Detailed 3D CAD Blueprint Wireframe SVG */}
                  <svg className="w-full h-full text-gold-550/80 stroke-[0.8]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    {/* Concentric circles and gridlines representing CAD rendering */}
                    <circle cx="50" cy="50" r="38" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="50" cy="50" r="28" strokeWidth="1.5" />
                    <line x1="50" y1="5" x2="50" y2="95" strokeWidth="0.8" strokeDasharray="2 2" />
                    <line x1="5" y1="50" x2="95" y2="50" strokeWidth="0.8" strokeDasharray="2 2" />
                    <polygon points="50,22 74,38 74,62 50,78 26,62 26,38" strokeWidth="1" className="text-neutral-700 animate-pulse" />
                    <circle cx="50" cy="50" r="2" fill="currentColor" />
                    {/* Dimensions indicators */}
                    <text x="54" y="18" className="font-mono text-[5px] fill-gold-700 font-bold uppercase">R: 28.00mm</text>
                    <text x="54" y="86" className="font-mono text-[5px] fill-gold-700 font-bold uppercase">X: 0.00 Y: 0.00</text>
                  </svg>
                </div>
              )}
              {activeStep === 2 && (
                <div className="w-full h-full flex items-center justify-center animate-fade-in relative">
                  <div className="absolute inset-0 bg-radial from-gold-100/40 to-transparent rounded-full animate-pulse" />
                  {/* Custom Grillz Teeth Silhouette SVG */}
                  <svg className="w-[85%] h-[85%] text-neutral-800 stroke-[1]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    {/* Silhouettes of top set of 6 teeth grillz */}
                    <path d="M 15,35 Q 20,25 28,30 Q 34,20 42,28 Q 50,18 58,28 Q 66,20 72,30 Q 80,25 85,35" strokeWidth="2" strokeLinecap="round" />
                    <path d="M 15,35 C 15,55 25,65 28,60 C 31,65 40,65 42,60 C 44,65 56,65 58,60 C 60,65 69,65 72,60 C 75,65 85,55 85,35 Z" fill="rgba(197, 160, 41, 0.15)" strokeWidth="1.5" />
                    {/* Vertical separation lines for teeth */}
                    <line x1="28" y1="30" x2="28" y2="60" strokeWidth="1.2" />
                    <line x1="42" y1="28" x2="42" y2="60" strokeWidth="1.2" />
                    <line x1="58" y1="28" x2="58" y2="60" strokeWidth="1.2" />
                    <line x1="72" y1="30" x2="72" y2="60" strokeWidth="1.2" />
                    {/* Micro diamond settings grid on central teeth */}
                    <circle cx="35" cy="45" r="1" fill="currentColor" />
                    <circle cx="35" cy="50" r="1" fill="currentColor" />
                    <circle cx="49" cy="45" r="1" fill="currentColor" />
                    <circle cx="49" cy="50" r="1" fill="currentColor" />
                    <circle cx="65" cy="45" r="1" fill="currentColor" />
                    <circle cx="65" cy="50" r="1" fill="currentColor" />
                  </svg>
                </div>
              )}
              {activeStep === 3 && (
                <div className="w-full h-full flex items-center justify-center animate-fade-in relative">
                  <div className="absolute -top-4 text-gold-500 animate-pulse"><Sparkles className="h-6 w-6" /></div>
                  
                  {/* Master Assembled Finished Pendant SVG */}
                  <svg className="w-full h-full text-gold-500 stroke-[0.8] relative z-0" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    {/* Bail / loop */}
                    <rect x="44" y="8" width="12" height="16" rx="4" strokeWidth="2.5" fill="none" />
                    <circle cx="50" cy="16" r="3" fill="currentColor" />
                    
                    {/* Pendant Body (Crowned monogram skull or shield) */}
                    <polygon points="50,28 78,42 78,68 50,90 22,68 22,42" strokeWidth="2.5" fill="rgba(19, 19, 20, 0.95)" />
                    <polygon points="50,33 73,46 73,65 50,84 27,65 27,46" strokeWidth="1" strokeDasharray="2 2" className="text-gold-600" />
                    
                    {/* Central Sparkling Diamond Facets */}
                    <polygon points="50,42 62,50 62,60 50,72 38,60 38,50" fill="rgba(255, 255, 255, 0.9)" className="text-neutral-900" />
                  </svg>
                  
                  {/* Sparkle indicators */}
                  <div className="absolute top-10 left-12 text-gold-400 animate-sparkle"><Sparkles className="h-4 w-4" /></div>
                  <div className="absolute bottom-10 right-12 text-gold-400 animate-sparkle" style={{ animationDelay: '0.4s' }}><Sparkles className="h-4 w-4" /></div>
                </div>
              )}
            </div>
            <span className="absolute bottom-4 left-6 text-[9px] uppercase tracking-widest text-neutral-400 font-mono">
              Atelier Assembler V1.2 • Live Frame
            </span>
          </div>

          {/* Selector Info Panel (col-span-5) */}
          <div className="lg:col-span-5 p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-neutral-200/80 text-left">
            <div className="space-y-8">
              <div className="flex gap-4">
                {[1, 2, 3].map(stepNum => (
                  <button
                    key={stepNum}
                    onClick={() => setActiveStep(stepNum)}
                    className={`flex-1 py-3 text-center text-xs font-sans font-bold border-b-2 transition-all uppercase tracking-wider cursor-pointer ${
                      activeStep === stepNum 
                        ? 'border-gold-500 text-neutral-900 font-bold' 
                        : 'border-neutral-200 text-neutral-400 hover:text-neutral-600'
                    }`}
                  >
                    Step 0{stepNum}
                  </button>
                ))}
              </div>

              <div className="space-y-4 animate-fade-in min-h-[160px]">
                <span className="text-[9px] font-sans font-bold tracking-widest text-gold-600 uppercase bg-gold-50 px-2 py-0.5 border border-gold-200/50 rounded-sm w-max block">
                  {activeStep === 1 && '01 / Idea to CAD Model'}
                  {activeStep === 2 && '02 / Dental Mold Fitment'}
                  {activeStep === 3 && '03 / Solid Cast & Setting'}
                </span>
                <h4 className="font-serif text-xl text-neutral-900 font-bold uppercase tracking-wide leading-tight">
                  {activeStep === 1 && '3D CAD Rendering & Design'}
                  {activeStep === 2 && 'Molding & Fit Optimization'}
                  {activeStep === 3 && 'Solid Casting & Diamond Setting'}
                </h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-light">
                  {activeStep === 1 && 'Every bespoke piece starts with a 3D digital model. We translate your sketches, reference images, or initial visions into a precise CAD blueprint detailing dimensions, metal weight, and micro-prong diamond layouts.'}
                  {activeStep === 2 && 'For Custom Grillz, we ship a professional dental impression kit to your door. You take the mold in 5 minutes, ship it back, and our bench uses the wax cast to fabricate a perfectly contouring, comfortable fit.'}
                  {activeStep === 3 && 'We cast the piece in solid 14k/18k gold or platinum. Our master setters then place each VVS diamond under a microscope using micro-claw prongs. After a final mirror-polish and quality check, it is secured for transit.'}
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-neutral-100">
              {activeStep === 1 && (
                <Link
                  href="/configurator"
                  className="inline-block px-7 py-4 text-[10px] font-sans tracking-widest uppercase font-bold gold-gradient text-white hover:gold-gradient-hover shadow-md rounded-sm w-full text-center hover:shadow-gold transition-all duration-300"
                >
                  Start Custom Design
                </Link>
              )}
              {activeStep === 2 && (
                <Link
                  href="/products?category=custom"
                  className="inline-block px-7 py-4 text-[10px] font-sans tracking-widest uppercase font-bold gold-gradient text-white hover:gold-gradient-hover shadow-md rounded-sm w-full text-center hover:shadow-gold transition-all duration-300"
                >
                  Order Grillz Mould Kit
                </Link>
              )}
              {activeStep === 3 && (
                <button
                  onClick={handleBookAppointment}
                  className="inline-block px-7 py-4 text-[10px] font-sans tracking-widest uppercase font-bold gold-gradient text-white hover:gold-gradient-hover shadow-md rounded-sm w-full text-center hover:shadow-gold transition-all duration-300 cursor-pointer"
                >
                  Book Bespoke Consultation
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 4. INTERACTIVE 4CS EDUCATIONAL HUB         */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12 reveal-on-scroll">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] tracking-widest text-gold-600 font-bold uppercase block">Expert Guidance</span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-neutral-900 font-light">Demystifying the 4Cs</h2>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
            Understand diamond metrics to select the perfect balance of carat, cut, color, and clarity.
          </p>
        </div>

        <div className="bg-gradient-to-b from-[#faf9f6] to-[#f3eedf] border border-gold-400/25 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl text-left">
          
          {/* Tab Selection (col-span-4) */}
          <div className="lg:col-span-4 p-8 space-y-3.5 border-b lg:border-b-0 lg:border-r border-gold-400/15 bg-[#faf9f6]/40">
            {[
              { id: 'carat' as const, label: 'Carat Weight', sub: 'Measurement of diamond mass' },
              { id: 'cut' as const, label: 'Cut Proportions', sub: 'Symmetry, Polish & Fire refractions' },
              { id: 'color' as const, label: 'Color Scale', sub: 'D (crystal clear) to L (warm tint)' },
              { id: 'clarity' as const, label: 'Clarity rating', sub: 'Microscopic inclusion signatures' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActive4C(tab.id)}
                className={`w-full text-left p-5 rounded-2xl transition-all duration-500 border cursor-pointer group relative ${
                  active4C === tab.id
                    ? 'border-gold-500 bg-white text-gold-700 shadow-md scale-[1.02] -translate-y-0.5'
                    : 'border-transparent text-neutral-500 hover:bg-white/50 hover:text-neutral-800'
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-wider flex items-center justify-between font-serif group-hover:text-gold-600 transition-colors">
                  {tab.label}
                  {active4C === tab.id && <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-ping" />}
                </p>
                <p className="text-[10px] text-neutral-400 font-light mt-1.5">{tab.sub}</p>
              </button>
            ))}
          </div>

          {/* Interactive Simulation (col-span-8) */}
          <div className="lg:col-span-8 p-12 flex flex-col md:flex-row justify-between items-center gap-12">
            
            {/* Visual simulation block */}
            <div className="w-60 h-60 bg-gradient-to-b from-white to-[#fcfaf2] border border-gold-400/20 rounded-full flex items-center justify-center relative flex-shrink-0 shadow-lg">
              
              {/* Dynamic Carat Simulator */}
              {active4C === 'carat' && (
                <div className="flex items-center justify-center w-full h-full animate-fade-in">
                  {/* Subtle radiating reflection rings representing presence scale */}
                  <div 
                    className="absolute rounded-full border border-gold-300/25 transition-all duration-300"
                    style={{ width: `${60 + educationCarat * 25}%`, height: `${60 + educationCarat * 25}%` }}
                  />
                  <div 
                    className="transition-all duration-300 w-[55%] h-[55%] flex items-center justify-center"
                    style={{ transform: `scale(${0.4 + (educationCarat / 5) * 0.9})` }}
                  >
                    <DiamondShapeSvg shape="Round" className="w-full h-full text-neutral-900 stroke-[0.8] filter drop-shadow-md" />
                  </div>
                  <span className="absolute bottom-5 font-mono text-[10px] font-bold text-gold-700 bg-white px-3.5 py-1.5 rounded-full border border-gold-300/35 shadow-md">
                    {educationCarat.toFixed(2)} Carat
                  </span>
                </div>
              )}

              {/* Dynamic Cut Simulator */}
              {active4C === 'cut' && (
                <div className="flex items-center justify-center w-full h-full animate-fade-in relative">
                  <div className="w-[58%] h-[58%] animate-[spin_18s_linear_infinite]">
                    <DiamondShapeSvg shape="Round" className="w-full h-full text-neutral-900 stroke-[1.2]" />
                  </div>
                  {/* Sparkling gold line rays indicating fire & brilliance */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <svg className="w-[90%] h-[90%] text-gold-400/80 stroke-[1.2] animate-pulse" viewBox="0 0 100 100" fill="none">
                      <line x1="50" y1="8" x2="50" y2="18" />
                      <line x1="50" y1="92" x2="50" y2="82" />
                      <line x1="8" y1="50" x2="18" y2="50" />
                      <line x1="92" y1="50" x2="82" y2="50" />
                      <line x1="20" y1="20" x2="28" y2="28" />
                      <line x1="80" y1="80" x2="72" y2="72" />
                      <line x1="80" y1="20" x2="72" y2="28" />
                      <line x1="20" y1="80" x2="28" y2="72" />
                    </svg>
                  </div>
                  <div className="absolute top-5 text-[9px] uppercase tracking-widest text-gold-600 font-bold bg-gold-50 px-2 py-0.5 border border-gold-200 rounded-sm">
                    Ideal Hearts & Arrows Cut
                  </div>
                </div>
              )}

              {/* Dynamic Color Simulator */}
              {active4C === 'color' && (
                <div className="flex flex-col items-center justify-center w-full h-full animate-fade-in relative px-4">
                  {/* Side-by-Side Comparison */}
                  <div className="flex gap-6 w-full justify-center">
                    <div className="text-center">
                      <div className="w-18 h-18 bg-white/60 rounded-full flex items-center justify-center p-2 border border-neutral-200">
                        <DiamondShapeSvg shape="Round" className="w-full h-full text-blue-500/80 stroke-[1]" />
                      </div>
                      <span className="text-[9px] font-mono font-bold text-neutral-700 mt-1 block">Grade D (Colorless)</span>
                    </div>
                    <div className="text-center">
                      <div className="w-18 h-18 bg-amber-50/70 rounded-full flex items-center justify-center p-2 border border-amber-200 relative">
                        <DiamondShapeSvg shape="Round" className="w-full h-full text-amber-700/80 stroke-[1]" />
                        <div className="absolute inset-0 bg-yellow-500/10 rounded-full mix-blend-color pointer-events-none" />
                      </div>
                      <span className="text-[9px] font-mono font-bold text-amber-800 mt-1 block">Grade L (Warm Tint)</span>
                    </div>
                  </div>
                  <span className="absolute bottom-5 font-mono text-[9px] font-bold text-neutral-500 uppercase tracking-wider">
                    Visual Color comparison
                  </span>
                </div>
              )}

              {/* Dynamic Clarity Simulator */}
              {active4C === 'clarity' && (
                <div className="flex items-center justify-center w-full h-full animate-fade-in relative">
                  {/* Lens simulation representing magnifying loop */}
                  <div className="w-[72%] h-[72%] rounded-full border-2 border-dashed border-neutral-400 flex items-center justify-center bg-white relative overflow-hidden">
                    <DiamondShapeSvg shape="Round" className="w-[80%] h-[80%] text-neutral-900 stroke-[1]" />
                    {/* Micro inclusions drawn as red markings */}
                    <svg className="absolute w-[50%] h-[50%] text-red-500/80" viewBox="0 0 100 100" fill="currentColor">
                      <circle cx="32" cy="46" r="1.5" />
                      <circle cx="58" cy="28" r="1.2" />
                      <circle cx="64" cy="62" r="1" />
                      <path d="M 30,44 L 34,48" stroke="currentColor" strokeWidth="0.8" />
                      <path d="M 34,44 L 30,48" stroke="currentColor" strokeWidth="0.8" />
                    </svg>
                    <div className="absolute inset-0 border border-neutral-300 rounded-full pointer-events-none" />
                  </div>
                  <span className="absolute bottom-5 font-mono text-[9px] font-bold text-red-700 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-100 shadow-xs uppercase tracking-wide">
                    SI2: Inclusions Under 10x Loupe
                  </span>
                </div>
              )}

            </div>

            {/* Explanation details */}
            <div className="flex-1 space-y-5 md:pl-4">
              <h4 className="font-serif text-lg text-neutral-900 font-bold uppercase tracking-wider">
                {active4C === 'carat' && 'Understanding Carat Weight'}
                {active4C === 'cut' && 'Understanding Cut & Brilliance'}
                {active4C === 'color' && 'Understanding Color Grading'}
                {active4C === 'clarity' && 'Understanding Clarity Signature'}
              </h4>
              <p className="text-xs text-neutral-500 leading-relaxed font-light font-sans">
                {active4C === 'carat' && 'Carat refers strictly to the weight of the diamond, not its physical diameter. While a larger carat weight scales stone presence, proper proportion mapping is required to maintain optical light output. Our vault logs diamonds up to 10+ carats.'}
                {active4C === 'cut' && 'The cut determines a diamond\'s fire, sparkle, and scintillation. A higher cut grade (Excellent or Cupid\'s Ideal) reflects maximum light back to the eye rather than letting it leak out the bottom. Frank Lucas Jewelry inventories only feature Excellent-grade parameters.'}
                {active4C === 'color' && 'Diamonds are graded on a colorlessness scale from D (absolutely crystal clear) to Z (noticeable yellow or brown tint). For maximum value, selecting grades between G and F offers near-colorless elegance without the premium cost of D-grade.'}
                {active4C === 'clarity' && 'Diamonds formed under extreme pressures feature natural birthmarks called inclusions or blemishes. Clarity grades list from Flawless (FL) down to Included. Selecting VS2 or SI1 offers stones that are eye-clean to the naked eye.'}
              </p>

              {/* Carat simulator slider bar */}
              {active4C === 'carat' && (
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-neutral-400 font-bold">
                    <span>Drag to Adjust Carat Weight</span>
                    <span className="text-gold-600">{educationCarat.toFixed(2)} ct</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5.0"
                    step="0.05"
                    value={educationCarat}
                    onChange={(e) => setEducationCarat(parseFloat(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer h-1 bg-neutral-200 rounded-lg appearance-none"
                  />
                </div>
              )}

              <div className="pt-2">
                <Link
                  href="/diamonds"
                  className="inline-flex items-center gap-1.5 text-[9.5px] font-sans tracking-widest font-bold uppercase text-neutral-800 hover:text-gold-600 transition-colors hover-border-draw"
                >
                  Browse Vault Diamonds <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================== */}
      {/* 5. EDITORIAL LOOKBOOKS (COLLECTION SPOT)   */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12 reveal-on-scroll">
        <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-b border-gold-400/20 pb-4 text-left">
          <div className="space-y-1">
            <span className="text-[10px] tracking-widest text-gold-600 font-bold uppercase block">Editorial Sets</span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-neutral-900 font-light">Curated Lookbooks</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setLookbookIdx(prev => (prev - 1 + lookbooks.length) % lookbooks.length)}
              className="p-2.5 border border-neutral-300 hover:bg-neutral-50 transition-colors rounded-sm cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setLookbookIdx(prev => (prev + 1) % lookbooks.length)}
              className="p-2.5 border border-neutral-300 hover:bg-neutral-50 transition-colors rounded-sm cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="group bg-gradient-to-b from-[#111112] to-[#070708] text-white rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl border border-gold-500/20 min-h-[460px] text-left relative">
          
          {/* Decorative corner brackets like a luxury gallery plaque */}
          <div className="absolute top-5 left-5 w-5 h-5 border-t border-l border-gold-400/40 pointer-events-none"></div>
          <div className="absolute top-5 right-5 w-5 h-5 border-t border-r border-gold-400/40 pointer-events-none"></div>
          <div className="absolute bottom-5 left-5 w-5 h-5 border-b border-l border-gold-400/40 pointer-events-none"></div>
          <div className="absolute bottom-5 right-5 w-5 h-5 border-b border-r border-gold-400/40 pointer-events-none"></div>

          {/* Lookbook Description (col-span-5) */}
          <div className="md:col-span-5 p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-neutral-900/60 relative z-10">
            <div key={lookbookIdx} className="space-y-6 animate-fade-in">
              <span className="text-[8.5px] font-mono tracking-[0.25em] text-[#e7d3a2] bg-[#201d16] border border-gold-500/25 px-4 py-1.5 rounded-full w-max block font-bold">
                {lookbooks[lookbookIdx].tag}
              </span>
              <h3 className="font-serif text-3xl tracking-wide uppercase text-neutral-100 font-light leading-tight">
                {lookbooks[lookbookIdx].title}
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light font-sans">
                {lookbooks[lookbookIdx].desc}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-neutral-800/85 mt-8">
              <div className="flex justify-between items-baseline text-[9.5px] font-mono tracking-widest uppercase">
                <span className="text-neutral-500">Specifications</span>
                <span className="text-neutral-200 font-semibold">{lookbooks[lookbookIdx].carat} • {lookbooks[lookbookIdx].metal}</span>
              </div>
              <div className="flex justify-between items-baseline text-[9.5px] font-mono tracking-widest uppercase">
                <span className="text-neutral-500">Estimated Price</span>
                <span className="text-gold-450 font-bold text-sm font-serif">{formatPrice(lookbooks[lookbookIdx].price)}</span>
              </div>
              <button 
                onClick={handleBookAppointment}
                className="w-full py-4 text-center text-[10px] font-sans tracking-widest font-bold uppercase gold-gradient text-white hover:gold-gradient-hover shadow-md rounded-xl mt-3 transition-all duration-300 cursor-pointer"
              >
                Inquire About This Set
              </button>
            </div>
          </div>

          {/* Lookbook Graphic Backdrop (col-span-7) */}
          <div className="md:col-span-7 bg-[radial-gradient(circle_at_center,#161618_0%,#050505_100%)] p-12 flex items-center justify-center relative overflow-hidden aspect-square md:aspect-auto">
            {/* Fine luxury gridlines background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#c5a029_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            {/* Ambient gold glow behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />

            {/* Elegant luxury visual layout */}
            <div key={lookbookIdx} className="w-full max-w-[340px] aspect-[3/4] bg-[#0c0c0d] border border-gold-400/25 rounded-3xl flex items-center justify-center p-3 relative overflow-hidden shadow-2xl animate-fade-in group">
              {/* Gold frame inner glow */}
              <div className="absolute inset-0 border border-gold-500/10 rounded-2xl pointer-events-none z-10" />
              <img
                src={lookbooks[lookbookIdx].image}
                alt={lookbooks[lookbookIdx].title}
                className="w-full h-full object-cover rounded-2xl filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)] transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
            </div>
            <span className="absolute bottom-4 right-6 text-[8px] uppercase tracking-[0.25em] text-neutral-600 font-mono select-none">
              Frank Lucas Jewelry Lookbook 2026/27
            </span>
          </div>

        </div>
      </section>

      {/* ========================================== */}
      {/* 6. CATEGORIES GALLERY GRID                 */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12 reveal-on-scroll">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] tracking-widest text-gold-600 font-bold uppercase block">Shop The Catalog</span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-neutral-900 font-light">Explore Collections</h2>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
            Each collection represents a masterwork of bench jewelry, cast in solid gold and hand-assembled with matching VVS stones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 text-left">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.path}
              className={`group relative overflow-hidden flex flex-col justify-between aspect-[4/5] shadow-lg hover:shadow-xl transition-all duration-500 rounded-sm border border-gold-500/10 ${
                cat.featured ? 'sm:col-span-2 sm:aspect-[8/5]' : ''
              }`}
            >
              {/* Full-bleed background image */}
              <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Dark premium gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/45 to-black/20 transition-all duration-500 group-hover:via-neutral-950/55" />
              </div>

              {/* Decorative Border Draw Animation */}
              <div className="absolute inset-0 border border-gold-500/0 group-hover:border-gold-500/30 transition-all duration-500 pointer-events-none z-20" />

              {/* Category description */}
              <div className="space-y-2.5 z-10 p-6 md:p-8">
                <span className="text-[8px] tracking-widest text-gold-300 font-bold uppercase block">
                  {cat.label}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-gold-200 transition-colors leading-tight font-light uppercase tracking-wide">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-neutral-300 font-sans font-light tracking-wide max-w-[210px] leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              {/* Action indicator */}
              <div className="z-10 p-6 md:p-8 pt-0 mt-auto">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-sans tracking-widest uppercase font-bold text-gold-400 group-hover:text-white transition-colors">
                  Explore {cat.featured ? 'Configurator' : 'Vault'} <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* 7. HERITAGE TIMELINE                       */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16 relative overflow-hidden reveal-on-scroll">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] tracking-widest text-gold-600 font-bold uppercase block">Our Journey</span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-neutral-900 font-light">Brand Evolution</h2>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
            Decades of bench dedication, streetwear style influence, and custom design innovation.
          </p>
        </div>

        <div className="relative border-l border-gold-300/35 max-w-2xl mx-auto pl-10 space-y-16 text-left py-4">
          {milestones.map((ms, idx) => (
            <div key={idx} className="relative space-y-2 group">
              {/* Timeline diamond node */}
              <span className="absolute -left-[49px] top-1 w-4.5 h-4.5 bg-neutral-950 border border-gold-400 rotate-45 flex items-center justify-center group-hover:scale-110 group-hover:bg-gold-500 transition-all duration-300 shadow-sm">
                <span className="w-1.5 h-1.5 bg-gold-200 rounded-full" />
              </span>
              
              {/* Giant background faint watermark of the year */}
              <div className="absolute right-0 -top-8 font-serif text-6xl font-bold text-neutral-300/15 select-none pointer-events-none">
                {ms.year}
              </div>

              <span className="font-mono text-xs font-bold text-gold-600 block tracking-widest">{ms.year}</span>
              <h4 className="font-serif text-lg text-neutral-900 font-bold uppercase tracking-wider">{ms.title}</h4>
              <p className="text-xs text-neutral-500 leading-relaxed font-sans font-light max-w-lg">
                {ms.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* 8. MEET THE MASTER ARTISANS                */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12 reveal-on-scroll">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] tracking-widest text-gold-600 font-bold uppercase block">The Bench</span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-neutral-900 font-light">Meet Our Artisans</h2>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
            Every piece is individual, carrying the signature mark of our dedicated Frank Lucas Jewelry craftspeople.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
          {artisans.map((art, idx) => (
            <div key={idx} className="bg-white border border-neutral-200/80 p-10 rounded-sm shadow-xs space-y-5 flex flex-col justify-between hover-luxury-lift relative">
              <div className="absolute top-4 right-4 opacity-5 pointer-events-none select-none">
                {/* Visual hallmark seal */}
                <svg className="w-16 h-16 text-neutral-900" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M 50,0 C 77,0 100,23 100,50 C 100,77 77,100 50,100 C 23,100 0,77 0,50 C 0,23 23,0 50,0 Z M 50,15 C 30,15 15,30 15,50 C 15,70 30,85 50,85 C 70,85 85,70 85,50 C 85,30 70,15 50,15 Z" />
                </svg>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 text-gold-500">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="h-3.5 w-3.5 fill-currentColor stroke-none" />)}
                </div>
                
                <p className="font-serif text-base italic text-neutral-800 leading-relaxed font-light">
                  &ldquo;{art.quote}&rdquo;
                </p>
              </div>

              <div className="border-t border-neutral-100 pt-6 flex justify-between items-end mt-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">{art.name}</h4>
                  <p className="text-[10px] text-neutral-400 font-sans font-light mt-1">{art.role}</p>
                </div>
                <span className="text-[9px] font-mono text-gold-600 uppercase tracking-widest font-bold bg-gold-50 border border-gold-300/30 px-3 py-1 rounded-sm">
                  {art.specialty}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* 9. CURATED PRODUCTS VAULT FEED             */}
      {/* ========================================== */}
      {products.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12 reveal-on-scroll">
          <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-b border-gold-400/20 pb-4 text-left">
            <div className="space-y-1">
              <span className="text-[10px] tracking-widest text-gold-600 font-bold uppercase block">
                Curated Vault
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-neutral-900 font-light">
                Featured Creations
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-sans tracking-widest uppercase font-bold text-neutral-700 hover:text-gold-500 transition-colors flex items-center gap-1 hover-border-draw"
            >
              View Entire Catalog <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((prod) => (
              <div
                key={prod.id}
                className="group flex flex-col bg-white border border-neutral-200/80 shadow-xs hover:shadow-md hover-luxury-lift rounded-sm overflow-hidden text-left relative"
              >
                {/* Decorative Border Draw Animation */}
                <div className="absolute inset-0 border border-gold-500/0 group-hover:border-gold-500/20 transition-all duration-500 pointer-events-none z-20" />
                <div className="absolute top-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent group-hover:w-full transition-all duration-700 z-20" />
                <div className="absolute bottom-0 right-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent group-hover:w-full transition-all duration-700 z-20" />
                <div className="absolute top-0 left-0 h-0 w-[1px] bg-gradient-to-b from-transparent via-gold-400 to-transparent group-hover:h-full transition-all duration-700 z-20" />
                <div className="absolute top-0 right-0 h-0 w-[1px] bg-gradient-to-b from-transparent via-gold-400 to-transparent group-hover:h-full transition-all duration-700 z-20" />

                {/* Product Image Vitrine */}
                <div className="aspect-square bg-gradient-to-b from-[#faf9f6] to-[#f2eee7] border-b border-neutral-100 p-10 flex items-center justify-center overflow-hidden relative">
                  {/* Subtle ambient gold glow behind product image */}
                  <div className="absolute w-1/2 h-1/2 bg-gold-500/5 filter blur-[40px] pointer-events-none rounded-full" />
                  
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="max-w-[85%] max-h-[85%] object-contain group-hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.06)] relative z-10"
                  />
                  
                  {/* Subtle Top corner hallmark badge */}
                  <span className="absolute top-4 right-4 bg-white border border-neutral-200/70 p-2 rounded-sm text-gold-500 shadow-xs z-10">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>

                  {/* Museum quick-inquire overlay */}
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-[1px] z-10">
                    <Link
                      href={`/products/${prod.id}`}
                      className="px-6 py-3 text-[9px] font-sans tracking-widest uppercase font-bold border border-gold-300/40 text-gold-300 hover:text-white hover:border-gold-300 bg-black/60 backdrop-blur-xs transition-all duration-300 rounded-sm shadow-md"
                    >
                      Request Private Viewing
                    </Link>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans font-semibold">
                        {prod.category} • {prod.material}
                      </span>
                      <span className="text-[9px] font-mono text-gold-600 bg-gold-50 border border-gold-200/40 px-2 py-0.5 rounded-sm">
                        In Stock
                      </span>
                    </div>
                    <Link href={`/products/${prod.id}`}>
                      <h3 className="font-serif text-lg text-neutral-900 group-hover:text-gold-600 transition-colors font-medium leading-tight">
                        {prod.title}
                      </h3>
                    </Link>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
                    <span className="text-sm font-bold text-neutral-900 font-mono">{formatPrice(prod.price)}</span>
                    <Link
                      href={`/products/${prod.id}`}
                      className="text-[9px] font-sans tracking-widest font-bold uppercase text-gold-600 group-hover:text-gold-700 transition-colors flex items-center gap-1"
                    >
                      View Details <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================== */}
      {/* 10. LUXURY SHOWROOM INVITE                 */}
      {/* ========================================== */}
      <section className="relative h-[65vh] min-h-[420px] flex items-center justify-center text-white overflow-hidden border-y border-gold-400/20 reveal-on-scroll">
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img 
            src="/assets/images/homepage_showroom.png" 
            alt="London Showroom Private Salon" 
            className="w-full h-full object-cover"
          />
          {/* Deep dark luxury overlay */}
          <div className="absolute inset-0 bg-[#07090e]/85 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-[#07090e]/80" />
        </div>

        {/* Textured gold frame around the consultation text */}
        <div className="relative max-w-3xl mx-auto px-10 py-12 text-center space-y-6 z-10 border border-gold-300/20 bg-black/35 backdrop-blur-md rounded-sm m-4">
          <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-gold-400/45"></div>
          <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-gold-400/45"></div>
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-gold-400/45"></div>
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold-400/45"></div>

          <span className="text-[9px] tracking-[0.3em] text-gold-400 font-bold uppercase block">
            Private Appointment
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-white leading-tight font-light">
            Custom Studio Consultations
          </h2>
          <p className="text-xs sm:text-sm font-sans tracking-wider leading-relaxed max-w-xl mx-auto text-neutral-300 font-light">
            Schedule a private, one-on-one session with our design room to review custom sketches, select premium materials, and bring your custom statement piece to life.
          </p>
          <div className="pt-4">
            <button
              onClick={handleBookAppointment}
              className="px-9 py-4 text-xs font-sans tracking-widest uppercase font-bold bg-white text-neutral-900 hover:bg-neutral-100 shadow-md hover:shadow-gold transition-all duration-300 rounded-sm cursor-pointer"
            >
              Book Private Salon Review
            </button>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 10.5. PREMIUM NEWSLETTER SIGNUP            */}
      {/* ========================================== */}
      <section className="bg-white border-y border-gold-400/15 py-16 text-center font-sans reveal-on-scroll">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <div className="space-y-2">
            <span className="text-[9px] tracking-[0.3em] text-gold-600 font-bold uppercase block">Stay Connected</span>
            <h2 className="font-serif text-3xl tracking-widest uppercase text-neutral-900 leading-tight">
              Join The Vault List
            </h2>
            <p className="text-xs text-neutral-400 max-w-md mx-auto leading-relaxed">
              Subscribe to receive exclusive invitations to private collection drops, luxury timepiece announcements, and priority appointment booking for Frank Lucas Jewelry.
            </p>
          </div>
          
          {newsletterSubscribed ? (
            <div className="max-w-md mx-auto p-4 bg-emerald-50 border border-emerald-300 rounded text-emerald-800 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 animate-fade-in">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Successfully Subscribed to The Vault List!</span>
            </div>
          ) : (
            <form 
              onSubmit={handleNewsletterSubmit} 
              className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 border border-neutral-200 px-4 py-3.5 text-xs bg-neutral-50/50 rounded focus:outline-none focus:ring-1 focus:ring-gold-400 font-sans"
              />
              <button
                type="submit"
                className="px-6 py-3.5 text-xs font-sans tracking-widest uppercase font-semibold gold-gradient text-white hover:gold-gradient-hover shadow-md hover:shadow-gold transition-all duration-300 rounded cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ========================================== */}
      {/* 11. TRUST BADGES                           */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left reveal-on-scroll">
        <div className="border border-neutral-200/80 p-8 flex flex-col items-start space-y-4 bg-white rounded-sm shadow-xs hover-luxury-lift">
          <div className="p-3 bg-gold-50 border border-gold-200/50 rounded-sm">
            <ShieldCheck className="h-6 w-6 text-gold-600 stroke-[1.2]" />
          </div>
          <h4 className="font-serif text-sm uppercase tracking-wider text-neutral-900 font-bold">100% Insured Transit</h4>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
            Every shipment is registered with premium courier services, fully insured in transit, and requires direct adult signature verification.
          </p>
        </div>
        <div className="border border-neutral-200/80 p-8 flex flex-col items-start space-y-4 bg-white rounded-sm shadow-xs hover-luxury-lift">
          <div className="p-3 bg-gold-50 border border-gold-200/50 rounded-sm">
            <Truck className="h-6 w-6 text-gold-600 stroke-[1.2]" />
          </div>
          <h4 className="font-serif text-sm uppercase tracking-wider text-neutral-900 font-bold">Overnight FedEx Delivery</h4>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
            Complimentary shipping is automatically upgraded to overnight express once bench inspection is signed off.
          </p>
        </div>
        <div className="border border-neutral-200/80 p-8 flex flex-col items-start space-y-4 bg-white rounded-sm shadow-xs hover-luxury-lift">
          <div className="p-3 bg-gold-50 border border-gold-200/50 rounded-sm">
            <Award className="h-6 w-6 text-gold-600 stroke-[1.2]" />
          </div>
          <h4 className="font-serif text-sm uppercase tracking-wider text-neutral-900 font-bold">Lifetime Bench Warranty</h4>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
            Our warranty covers loose stone tightening, cleaning, and structural checks forever to preserve family heirlooms.
          </p>
        </div>
      </section>

    </div>
  );
}
