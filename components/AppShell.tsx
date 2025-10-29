'use client';

import { ReactNode } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { CubeIcon, SparklesIcon } from '@heroicons/react/24/solid';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'minimal';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-surface bg-bg/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-md flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 transition-smooth hover:opacity-80">
            <SparklesIcon className="w-8 h-8 text-accent" />
            <span className="text-xl font-bold">AI API Network</span>
          </Link>
          
          {variant === 'default' && (
            <nav className="hidden md:flex items-center gap-lg">
              <Link href="/" className="text-text-secondary hover:text-text-primary transition-fast">
                Marketplace
              </Link>
              <Link href="/publish" className="text-text-secondary hover:text-text-primary transition-fast">
                Publish API
              </Link>
              <Link href="/dashboard" className="text-text-secondary hover:text-text-primary transition-fast">
                Dashboard
              </Link>
            </nav>
          )}
          
          <ConnectButton />
        </div>
      </header>
      
      <main className="flex-1">
        {children}
      </main>
      
      <footer className="border-t border-surface bg-surface py-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
            <div>
              <div className="flex items-center gap-2 mb-md">
                <SparklesIcon className="w-6 h-6 text-accent" />
                <span className="font-bold">AI API Network</span>
              </div>
              <p className="text-text-secondary text-sm">
                Decentralized AI API marketplace on Binance Smart Chain with zero-gas fee transactions.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-md">Resources</h3>
              <ul className="space-y-sm text-text-secondary text-sm">
                <li><Link href="/docs" className="hover:text-text-primary transition-fast">Documentation</Link></li>
                <li><Link href="/api-reference" className="hover:text-text-primary transition-fast">API Reference</Link></li>
                <li><Link href="/support" className="hover:text-text-primary transition-fast">Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-md">Community</h3>
              <ul className="space-y-sm text-text-secondary text-sm">
                <li><a href="https://github.com" className="hover:text-text-primary transition-fast">GitHub</a></li>
                <li><a href="https://twitter.com" className="hover:text-text-primary transition-fast">Twitter</a></li>
                <li><a href="https://discord.com" className="hover:text-text-primary transition-fast">Discord</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-xl pt-lg border-t border-bg text-center text-text-secondary text-sm">
            © 2024 AI API Network. Built on Binance Smart Chain.
          </div>
        </div>
      </footer>
    </div>
  );
}
