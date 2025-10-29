'use client';

import { 
  CubeIcon, 
  MagnifyingGlassIcon, 
  BoltIcon, 
  ChartBarIcon 
} from '@heroicons/react/24/solid';

const features = [
  {
    icon: CubeIcon,
    title: 'Developer API Publishing',
    description: 'List your AI models as APIs, set pricing per call, and manage access permissions with transparent revenue tracking.',
  },
  {
    icon: MagnifyingGlassIcon,
    title: 'AI API Discovery',
    description: 'Browse a searchable marketplace of specialized AI APIs with transparent pricing and simplified integration.',
  },
  {
    icon: BoltIcon,
    title: 'Zero-Gas Fee Transactions',
    description: 'Pay only for the AI service without network transaction costs. Meta-transactions handle all gas fees automatically.',
  },
  {
    icon: ChartBarIcon,
    title: 'On-Chain Usage Tracking',
    description: 'Every API call is transparently recorded on BSC with automated smart contract payouts to developers.',
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-xl bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-xl">
          <h2 className="text-4xl font-bold mb-md">Why AI API Network?</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Built on Binance Smart Chain for fast, affordable, and transparent AI API transactions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-surface border border-accent/10 rounded-lg p-lg hover:border-accent/30 transition-smooth shadow-card"
            >
              <feature.icon className="w-12 h-12 text-accent mb-md" />
              <h3 className="text-2xl font-bold mb-sm">{feature.title}</h3>
              <p className="text-text-secondary leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
