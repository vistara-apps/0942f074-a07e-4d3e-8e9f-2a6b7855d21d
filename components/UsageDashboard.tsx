'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { 
  ChartBarIcon, 
  CurrencyDollarIcon, 
  ClockIcon,
  ArrowTrendingUpIcon 
} from '@heroicons/react/24/solid';

interface UsageDashboardProps {
  variant: 'developer' | 'consumer';
}

export function UsageDashboard({ variant }: UsageDashboardProps) {
  const { address, isConnected } = useAccount();
  const [timeRange, setTimeRange] = useState('7d');

  // Mock data
  const stats = variant === 'developer' ? {
    totalEarnings: '12.45',
    totalCalls: '23,891',
    activeAPIs: '3',
    avgCallPrice: '0.0005',
  } : {
    totalSpent: '5.67',
    totalCalls: '11,340',
    activeAPIs: '5',
    avgCallPrice: '0.0005',
  };

  const recentActivity = [
    { api: 'GPT-4 Text Generation', calls: 1234, amount: '1.234', time: '2 hours ago' },
    { api: 'Sentiment Analysis Pro', calls: 5678, amount: '2.839', time: '5 hours ago' },
    { api: 'Translation Engine', calls: 890, amount: '0.712', time: '1 day ago' },
  ];

  if (!isConnected) {
    return (
      <div className="bg-surface border border-accent/10 rounded-lg p-xl text-center">
        <p className="text-text-secondary">Please connect your wallet to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="space-y-lg">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        <div className="bg-surface border border-accent/10 rounded-lg p-lg">
          <div className="flex items-center justify-between mb-sm">
            <span className="text-text-secondary text-sm">
              {variant === 'developer' ? 'Total Earnings' : 'Total Spent'}
            </span>
            <CurrencyDollarIcon className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold text-accent">{stats.totalEarnings || stats.totalSpent} USD1</div>
        </div>

        <div className="bg-surface border border-accent/10 rounded-lg p-lg">
          <div className="flex items-center justify-between mb-sm">
            <span className="text-text-secondary text-sm">Total API Calls</span>
            <ChartBarIcon className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold">{stats.totalCalls}</div>
        </div>

        <div className="bg-surface border border-accent/10 rounded-lg p-lg">
          <div className="flex items-center justify-between mb-sm">
            <span className="text-text-secondary text-sm">Active APIs</span>
            <ArrowTrendingUpIcon className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold">{stats.activeAPIs}</div>
        </div>

        <div className="bg-surface border border-accent/10 rounded-lg p-lg">
          <div className="flex items-center justify-between mb-sm">
            <span className="text-text-secondary text-sm">Avg. Call Price</span>
            <CurrencyDollarIcon className="w-5 h-5 text-accent" />
          </div>
          <div className="text-3xl font-bold">{stats.avgCallPrice} USD1</div>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-sm">
        {['24h', '7d', '30d', '90d'].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-md py-sm rounded-md text-sm font-medium transition-smooth ${
              timeRange === range
                ? 'bg-accent text-bg'
                : 'bg-surface text-text-secondary hover:text-text-primary border border-accent/20'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-surface border border-accent/10 rounded-lg p-lg">
        <h3 className="text-xl font-bold mb-lg">Recent Activity</h3>
        <div className="space-y-md">
          {recentActivity.map((activity, index) => (
            <div 
              key={index}
              className="flex items-center justify-between p-md bg-bg rounded-md border border-accent/10"
            >
              <div className="flex-1">
                <div className="font-semibold mb-xs">{activity.api}</div>
                <div className="text-sm text-text-secondary flex items-center gap-sm">
                  <ClockIcon className="w-4 h-4" />
                  {activity.time}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-accent">{activity.amount} USD1</div>
                <div className="text-sm text-text-secondary">{activity.calls} calls</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Claim Payout Button (Developer only) */}
      {variant === 'developer' && (
        <button className="w-full bg-accent text-bg px-xl py-md rounded-md font-semibold shadow-button hover:bg-accent/90 transition-smooth">
          Claim Payout ({stats.totalEarnings} USD1)
        </button>
      )}
    </div>
  );
}
