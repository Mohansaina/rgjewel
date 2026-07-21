'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DiamondsPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/products');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#070708] flex items-center justify-center">
      <div className="animate-pulse font-serif text-sm tracking-widest text-gold-450 uppercase">
        Loading...
      </div>
    </div>
  );
}
