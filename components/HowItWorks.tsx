'use client';

import { 
  UserPlusIcon, 
  MagnifyingGlassIcon, 
  BoltIcon, 
  CurrencyDollarIcon 
} from '@heroicons/react/24/solid';

const steps = [
  {
    icon: UserPlusIcon,
    title: 'Connect Wallet',
    description: 'Connect your BSC-compatible wallet (MetaMask, Trust Wallet) to get started.',
  },
  {
    icon: MagnifyingGlassIcon,
    title: 'Discover APIs',
    description: 'Browse the marketplace and find the perfect AI API for your needs.',
  },
  {
    icon: BoltIcon,
    title: 'Make API Calls',
    description: 'Integrate and use APIs with zero gas fees. Pay only for what you use.',
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Automated Payouts',
    description: 'Developers receive automatic payments for every API call made.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-xl bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-xl">
          <h2 className="text-4xl font-bold mb-md">How It Works</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Get started with AI API Network in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-surface border border-accent/10 rounded-lg p-lg text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-md">
                  <step.icon className="w-8 h-8 text-accent" />
                </div>
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-accent text-bg rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold mb-sm">{step.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
