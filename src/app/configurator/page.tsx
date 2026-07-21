'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '@/context/ToastContext';
import { Sparkles, Check, HelpCircle, ShieldCheck, Mail, Send, Camera, User } from 'lucide-react';

const Instagram = ({ className }: { className?: string }) => (
  <svg className={`${className} fill-none stroke-current`} strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

function ConfiguratorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { success, warning } = useToast();

  const [category, setCategory] = useState('Custom Grillz');
  const [metal, setMetal] = useState('18k Yellow Gold');
  const [details, setDetails] = useState('');
  const [budget, setBudget] = useState('£2,000 - £5,000');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [social, setSocial] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const catParam = searchParams ? searchParams.get('category') : null;
    if (catParam) {
      setCategory(catParam);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !details) {
      warning('Please fill in your name, email, and design details.');
      return;
    }
    setSubmitted(true);
    success('Bespoke inquiry submitted successfully! A master artisan will reach out.');
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#070708] px-4 py-16">
        <div className="max-w-md w-full bg-neutral-900/60 border border-gold-400/20 p-8 rounded-3xl text-center space-y-6 shadow-2xl backdrop-blur-xl relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,41,0.05)_0%,transparent_70%)] pointer-events-none" />
          <div className="w-16 h-16 bg-gold-500/10 border border-gold-400/35 rounded-full flex items-center justify-center mx-auto text-gold-450">
            <Check className="h-8 w-8 stroke-[2.5]" />
          </div>
          <h3 className="font-serif text-2xl uppercase tracking-wider text-neutral-100">Inquiry Received</h3>
          <div className="text-xs text-neutral-400 font-sans leading-relaxed space-y-3">
            <p className="font-bold text-neutral-200">Thank you, {name}!</p>
            <p>Our master jewelry designers will review your custom <strong>{category}</strong> request in <strong>{metal}</strong> and reach out to you within 24 hours.</p>
            <p>We will contact you via email ({email}){social && ` or Instagram (@${social.replace('@', '')})`}.</p>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setDetails('');
              setName('');
              setEmail('');
              setSocial('');
              router.push('/products');
            }}
            className="w-full py-3.5 text-[10px] tracking-widest font-bold uppercase gold-gradient text-white hover:gold-gradient-hover transition-all duration-300 rounded-lg"
          >
            Explore Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070708] text-neutral-300 font-sans py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[radial-gradient(circle_at_center,rgba(197,160,41,0.03)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[radial-gradient(circle_at_center,rgba(197,160,41,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* Left Column: Studio Pitch & Info */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left py-4">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold-400/20 bg-gold-400/5 text-[9px] uppercase tracking-widest text-gold-400 font-semibold font-mono">
              <Sparkles className="h-3 w-3 animate-pulse" /> Custom Studio Atelier
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-neutral-100 uppercase tracking-wide leading-tight">
              Bespoke <br className="hidden lg:block" />
              <span className="gold-text-shine italic font-bold">Commissions</span>
            </h1>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Bring your design dream to life. Submit your ideas, selects, references or requirements and collaborate directly with our design room. We specialize in custom grillz, statement chains, pendants, and unique luxury rings.
            </p>
          </div>

          <div className="space-y-4 border-t border-neutral-900 pt-6">
            <div className="flex gap-4 items-start">
              <ShieldCheck className="h-5 w-5 text-gold-450 flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <h4 className="text-xs text-neutral-200 uppercase tracking-widest font-serif font-bold">Premium Materials</h4>
                <p className="text-[10px] text-neutral-500 font-light">Solid 18k Gold (Yellow, White, Rose) & Platinum. Authenticated diamonds, moissanites, and natural gemstones.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Camera className="h-5 w-5 text-gold-450 flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <h4 className="text-xs text-neutral-200 uppercase tracking-widest font-serif font-bold">3D CAD Verification</h4>
                <p className="text-[10px] text-neutral-500 font-light">Before we cast or forge, you will review high-fidelity 3D CAD renders and digital mockups for approval.</p>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-900 pt-6 space-y-1">
            <span className="text-[8px] uppercase tracking-[0.25em] text-neutral-600 font-mono">Instagram Direct</span>
            <a href="https://instagram.com/rg.jewelry_sd" target="_blank" rel="noreferrer" className="text-xs text-gold-450 hover:underline flex items-center gap-1.5 font-semibold">
              @rg.jewelry_sd
            </a>
          </div>
        </div>

        {/* Right Column: Inquiry Form Panel */}
        <div className="lg:col-span-7 bg-[#111113] border border-neutral-900 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
          
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div className="space-y-4">
              <h3 className="font-serif text-sm uppercase tracking-widest text-neutral-100 border-b border-neutral-900 pb-3 font-bold">
                1. Select Commission Type
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Custom Grillz', 'Rings', 'Chains', 'Pendants', 'Bespoke Luxury', 'Repairs / Restyle'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-2 px-3 text-[10px] tracking-wider uppercase font-bold border transition-all duration-300 rounded-lg cursor-pointer ${
                      category === cat
                        ? 'border-gold-400 text-gold-300 bg-gold-400/5'
                        : 'border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-sm uppercase tracking-widest text-neutral-100 border-b border-neutral-900 pb-3 font-bold">
                2. Select Material / Metal
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['18k Yellow Gold', '18k White Gold', '18k Rose Gold', 'Platinum 950', 'Iced Out VVS', 'Sterling Silver'].map((met) => (
                  <button
                    key={met}
                    type="button"
                    onClick={() => setMetal(met)}
                    className={`py-2 px-3 text-[10px] tracking-wider uppercase font-bold border transition-all duration-300 rounded-lg cursor-pointer ${
                      metal === met
                        ? 'border-gold-400 text-gold-300 bg-gold-400/5'
                        : 'border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {met}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-sm uppercase tracking-widest text-neutral-100 border-b border-neutral-900 pb-3 font-bold">
                3. Design Details & Requirements
              </h3>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe your design. Include teeth count (for grillz), dimensions, sizes, letters (for nameplate), engraving requirements or general ideas."
                className="w-full bg-[#161619] border border-neutral-800 focus:border-gold-400 px-4 py-3 rounded-xl text-xs text-neutral-100 placeholder-neutral-600 focus:outline-none transition-colors min-h-[120px]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block">Estimated Budget</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-[#161619] border border-neutral-800 focus:border-gold-400 px-4 py-3 rounded-xl text-xs text-neutral-200 focus:outline-none transition-colors"
                >
                  <option>Under £1,000</option>
                  <option>£1,000 - £2,000</option>
                  <option>£2,000 - £5,000</option>
                  <option>£5,000 - £10,000</option>
                  <option>£10,000+</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block">Instagram Handle (Optional)</label>
                <div className="relative flex items-center">
                  <Instagram className="absolute left-3.5 h-4 w-4 text-neutral-650" />
                  <input
                    type="text"
                    value={social}
                    onChange={(e) => setSocial(e.target.value)}
                    placeholder="e.g. rg.jewelry_sd"
                    className="w-full bg-[#161619] border border-neutral-800 focus:border-gold-400 pl-10 pr-4 py-3 rounded-xl text-xs text-neutral-155 placeholder-neutral-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-neutral-900">
              <h3 className="font-serif text-sm uppercase tracking-widest text-neutral-100 pb-1 font-bold">
                4. Client Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative flex items-center">
                  <User className="absolute left-3.5 h-4 w-4 text-neutral-650" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-[#161619] border border-neutral-800 focus:border-gold-400 pl-10 pr-4 py-3 rounded-xl text-xs text-neutral-150 placeholder-neutral-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 h-4 w-4 text-neutral-650" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full bg-[#161619] border border-neutral-800 focus:border-gold-400 pl-10 pr-4 py-3 rounded-xl text-xs text-neutral-150 placeholder-neutral-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 text-[10px] tracking-widest font-bold uppercase gold-gradient text-white hover:gold-gradient-hover transition-all duration-500 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-500/5 mt-4"
            >
              Submit Studio Commission <Send className="h-3 w-3" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default function ConfiguratorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#070708] flex items-center justify-center text-gold-450 uppercase tracking-widest font-serif text-sm">
        Loading Atelier Studio...
      </div>
    }>
      <ConfiguratorContent />
    </Suspense>
  );
}
