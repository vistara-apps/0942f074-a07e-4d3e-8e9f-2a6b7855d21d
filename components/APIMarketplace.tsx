'use client';

import { useState } from 'react';
import { APICard } from './APICard';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';

const mockAPIs = [
  {
    id: '1',
    name: 'GPT-4 Text Generation',
    description: 'Advanced language model for text generation, completion, and analysis.',
    category: 'NLP',
    pricePerCall: '0.001',
    developer: '0x1234...5678',
    calls: 15420,
  },
  {
    id: '2',
    name: 'DALL-E Image Generation',
    description: 'Create stunning images from text descriptions using AI.',
    category: 'Image',
    pricePerCall: '0.005',
    developer: '0xabcd...efgh',
    calls: 8932,
  },
  {
    id: '3',
    name: 'Whisper Speech-to-Text',
    description: 'Convert audio to text with high accuracy in multiple languages.',
    category: 'Audio',
    pricePerCall: '0.002',
    developer: '0x9876...5432',
    calls: 12045,
  },
  {
    id: '4',
    name: 'Sentiment Analysis Pro',
    description: 'Analyze sentiment and emotions in text with advanced NLP.',
    category: 'NLP',
    pricePerCall: '0.0005',
    developer: '0xfedc...ba98',
    calls: 23891,
  },
  {
    id: '5',
    name: 'Object Detection API',
    description: 'Detect and classify objects in images with bounding boxes.',
    category: 'Vision',
    pricePerCall: '0.003',
    developer: '0x5555...6666',
    calls: 9234,
  },
  {
    id: '6',
    name: 'Translation Engine',
    description: 'Translate text between 100+ languages with neural networks.',
    category: 'NLP',
    pricePerCall: '0.0008',
    developer: '0x7777...8888',
    calls: 18765,
  },
];

const categories = ['All', 'NLP', 'Image', 'Audio', 'Vision'];

export function APIMarketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredAPIs = mockAPIs.filter(api => {
    const matchesSearch = api.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         api.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || api.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="marketplace" className="py-xl bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-xl">
          <h2 className="text-4xl font-bold mb-md">AI API Marketplace</h2>
          <p className="text-text-secondary text-lg">
            Discover and integrate specialized AI capabilities into your applications.
          </p>
        </div>

        <div className="mb-xl">
          <div className="relative max-w-2xl mx-auto mb-lg">
            <MagnifyingGlassIcon className="absolute left-md top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search AI APIs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-bg border border-accent/20 rounded-md pl-12 pr-md py-md text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-accent/40 transition-smooth"
            />
          </div>

          <div className="flex flex-wrap gap-sm justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-md py-sm rounded-full text-sm font-medium transition-smooth ${
                  selectedCategory === category
                    ? 'bg-accent text-bg'
                    : 'bg-bg text-text-secondary hover:text-text-primary border border-accent/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {filteredAPIs.map((api) => (
            <APICard key={api.id} api={api} variant="default" />
          ))}
        </div>

        {filteredAPIs.length === 0 && (
          <div className="text-center py-xl">
            <p className="text-text-secondary text-lg">No APIs found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
