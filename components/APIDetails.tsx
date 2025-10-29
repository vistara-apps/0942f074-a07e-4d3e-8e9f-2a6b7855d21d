'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { useB402Payment } from '@/hooks/useB402Payment';
import { 
  CubeIcon, 
  DocumentTextIcon, 
  CurrencyDollarIcon,
  ChartBarIcon,
  PlayIcon 
} from '@heroicons/react/24/solid';

interface APIDetailsProps {
  apiId: string;
}

export function APIDetails({ apiId }: APIDetailsProps) {
  const { isConnected } = useAccount();
  const { pay } = useB402Payment();
  const [isPaying, setIsPaying] = useState(false);
  const [testInput, setTestInput] = useState('');

  // Mock API data
  const api = {
    id: apiId,
    name: 'GPT-4 Text Generation',
    description: 'Advanced language model for text generation, completion, and analysis with state-of-the-art performance.',
    category: 'NLP',
    pricePerCall: '0.001',
    developer: '0x1234567890abcdef1234567890abcdef12345678',
    calls: 15420,
    documentationUrl: 'https://docs.example.com',
    endpointUrl: 'https://api.example.com/v1/generate',
  };

  const handleTestAPI = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (!testInput.trim()) {
      alert('Please enter some test input');
      return;
    }

    setIsPaying(true);
    try {
      // Make B402 payment
      await pay({
        amount: api.pricePerCall,
        recipientAddress: api.developer,
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert('API call successful! (Demo mode)\n\nResponse: This is a simulated response from the AI API.');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-lg">
          <div className="bg-surface border border-accent/10 rounded-lg p-xl">
            <div className="flex items-start gap-md mb-lg">
              <CubeIcon className="w-12 h-12 text-accent flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-sm mb-sm">
                  <h1 className="text-3xl font-bold">{api.name}</h1>
                  <span className="text-xs bg-accent/10 text-accent px-sm py-xs rounded-full">
                    {api.category}
                  </span>
                </div>
                <p className="text-text-secondary leading-relaxed">{api.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-md pt-lg border-t border-bg">
              <div>
                <div className="text-text-secondary text-sm mb-xs">Price per Call</div>
                <div className="text-xl font-bold text-accent">{api.pricePerCall} USD1</div>
              </div>
              <div>
                <div className="text-text-secondary text-sm mb-xs">Total Calls</div>
                <div className="text-xl font-bold">{api.calls.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-text-secondary text-sm mb-xs">Developer</div>
                <div className="text-sm font-mono">{api.developer.slice(0, 10)}...</div>
              </div>
            </div>
          </div>

          {/* Test API */}
          <div className="bg-surface border border-accent/10 rounded-lg p-xl">
            <h2 className="text-2xl font-bold mb-lg flex items-center gap-sm">
              <PlayIcon className="w-6 h-6 text-accent" />
              Test API
            </h2>
            <div className="space-y-md">
              <div>
                <label htmlFor="testInput" className="block text-sm font-medium mb-sm">
                  Input
                </label>
                <textarea
                  id="testInput"
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  rows={4}
                  className="w-full bg-bg border border-accent/20 rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent/40 transition-smooth resize-none"
                  placeholder="Enter your test input here..."
                />
              </div>
              <button
                onClick={handleTestAPI}
                disabled={!isConnected || isPaying}
                className="w-full bg-accent text-bg px-xl py-md rounded-md font-semibold shadow-button hover:bg-accent/90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPaying ? 'Processing...' : `Test API (${api.pricePerCall} USD1)`}
              </button>
              {!isConnected && (
                <p className="text-text-secondary text-sm text-center">
                  Connect your wallet to test the API
                </p>
              )}
            </div>
          </div>

          {/* Documentation */}
          <div className="bg-surface border border-accent/10 rounded-lg p-xl">
            <h2 className="text-2xl font-bold mb-lg flex items-center gap-sm">
              <DocumentTextIcon className="w-6 h-6 text-accent" />
              Documentation
            </h2>
            <div className="space-y-md">
              <div>
                <h3 className="font-semibold mb-sm">Endpoint</h3>
                <code className="block bg-bg px-md py-sm rounded-md text-sm font-mono text-accent">
                  {api.endpointUrl}
                </code>
              </div>
              <div>
                <h3 className="font-semibold mb-sm">Authentication</h3>
                <p className="text-text-secondary text-sm">
                  Include your wallet signature in the Authorization header.
                </p>
              </div>
              <a
                href={api.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-bg border border-accent/20 text-text-primary px-md py-sm rounded-md text-sm hover:border-accent/40 transition-smooth"
              >
                View Full Documentation →
              </a>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-lg">
          <div className="bg-surface border border-accent/10 rounded-lg p-lg sticky top-24">
            <h3 className="font-bold mb-lg">Quick Stats</h3>
            <div className="space-y-md">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary text-sm">Category</span>
                <span className="font-semibold">{api.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary text-sm">Price</span>
                <span className="font-semibold text-accent">{api.pricePerCall} USD1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary text-sm">Total Calls</span>
                <span className="font-semibold">{api.calls.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary text-sm">Gas Fees</span>
                <span className="font-semibold text-accent">Zero</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
