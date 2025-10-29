'use client';

import Link from 'next/link';
import { CubeIcon, ChartBarIcon } from '@heroicons/react/24/solid';

interface APICardProps {
  api: {
    id: string;
    name: string;
    description: string;
    category: string;
    pricePerCall: string;
    developer: string;
    calls: number;
  };
  variant?: 'default' | 'compact';
}

export function APICard({ api, variant = 'default' }: APICardProps) {
  return (
    <Link href={`/api/${api.id}`}>
      <div className="bg-bg border border-accent/10 rounded-lg p-lg hover:border-accent/30 transition-smooth shadow-card h-full flex flex-col">
        <div className="flex items-start justify-between mb-md">
          <div className="flex items-center gap-sm">
            <CubeIcon className="w-8 h-8 text-accent" />
            <span className="text-xs bg-surface px-sm py-xs rounded-full text-text-secondary">
              {api.category}
            </span>
          </div>
          <div className="text-right">
            <div className="text-accent font-bold">{api.pricePerCall} USD1</div>
            <div className="text-xs text-text-secondary">per call</div>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-sm">{api.name}</h3>
        <p className="text-text-secondary text-sm mb-md flex-1 leading-relaxed">
          {api.description}
        </p>

        <div className="flex items-center justify-between pt-md border-t border-surface">
          <div className="flex items-center gap-xs text-text-secondary text-sm">
            <ChartBarIcon className="w-4 h-4" />
            <span>{api.calls.toLocaleString()} calls</span>
          </div>
          <div className="text-xs text-text-secondary">
            by {api.developer}
          </div>
        </div>
      </div>
    </Link>
  );
}
