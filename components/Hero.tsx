'use client';

import { SparklesIcon, BoltIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-bg to-surface py-xl md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,215,0,0.1),transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-surface border border-accent/20 rounded-full px-md py-sm mb-lg">
            <BoltIcon className="w-4 h-4 text-accent" />
            <span className="text-sm text-text-secondary">Zero-Gas Fee Transactions on BSC</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-lg leading-tight">
            Unlock AI Capabilities with{' '}
            <span className="text-accent">Pay-Per-Use APIs</span>
          </h1>
          
          <p className="text-xl text-text-secondary mb-xl max-w-2xl mx-auto leading-relaxed">
            A decentralized marketplace for AI model developers to monetize their APIs and for consumers to access specialized AI functionalities with secure, transparent micro-transactions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-md justify-center">
            <Link 
              href="/publish"
              className="bg-accent text-bg px-xl py-md rounded-md font-semibold shadow-button hover:bg-accent/90 transition-smooth"
            >
              Publish Your API
            </Link>
            <Link 
              href="#marketplace"
              className="bg-surface border border-accent/20 text-text-primary px-xl py-md rounded-md font-semibold hover:border-accent/40 transition-smooth"
            >
              Browse APIs
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mt-xl max-w-3xl mx-auto">
            <div className="flex items-center gap-sm justify-center">
              <BoltIcon className="w-5 h-5 text-accent" />
              <span className="text-text-secondary">Zero Gas Fees</span>
            </div>
            <div className="flex items-center gap-sm justify-center">
              <ShieldCheckIcon className="w-5 h-5 text-accent" />
              <span className="text-text-secondary">Transparent Payments</span>
            </div>
            <div className="flex items-center gap-sm justify-center">
              <SparklesIcon className="w-5 h-5 text-accent" />
              <span className="text-text-secondary">Instant Access</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
