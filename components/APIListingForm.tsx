'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { PlusCircleIcon } from '@heroicons/react/24/solid';

export function APIListingForm() {
  const { address, isConnected } = useAccount();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'NLP',
    documentationUrl: '',
    endpointUrl: '',
    pricePerCall: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API listing transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('API listed successfully! (Demo mode)');
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      category: 'NLP',
      documentationUrl: '',
      endpointUrl: '',
      pricePerCall: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-accent/10 rounded-lg p-xl">
      <div className="space-y-lg">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-sm">
            API Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-bg border border-accent/20 rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent/40 transition-smooth"
            placeholder="e.g., GPT-4 Text Generation"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-sm">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full bg-bg border border-accent/20 rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent/40 transition-smooth resize-none"
            placeholder="Describe what your API does and its key features..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-sm">
              Category *
            </label>
            <select
              id="category"
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-bg border border-accent/20 rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent/40 transition-smooth"
            >
              <option value="NLP">NLP</option>
              <option value="Image">Image</option>
              <option value="Audio">Audio</option>
              <option value="Vision">Vision</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="pricePerCall" className="block text-sm font-medium mb-sm">
              Price per Call (USD1) *
            </label>
            <input
              type="number"
              id="pricePerCall"
              name="pricePerCall"
              required
              step="0.0001"
              min="0"
              value={formData.pricePerCall}
              onChange={handleChange}
              className="w-full bg-bg border border-accent/20 rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent/40 transition-smooth"
              placeholder="0.001"
            />
          </div>
        </div>

        <div>
          <label htmlFor="documentationUrl" className="block text-sm font-medium mb-sm">
            Documentation URL *
          </label>
          <input
            type="url"
            id="documentationUrl"
            name="documentationUrl"
            required
            value={formData.documentationUrl}
            onChange={handleChange}
            className="w-full bg-bg border border-accent/20 rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent/40 transition-smooth"
            placeholder="https://docs.yourapi.com"
          />
        </div>

        <div>
          <label htmlFor="endpointUrl" className="block text-sm font-medium mb-sm">
            API Endpoint URL *
          </label>
          <input
            type="url"
            id="endpointUrl"
            name="endpointUrl"
            required
            value={formData.endpointUrl}
            onChange={handleChange}
            className="w-full bg-bg border border-accent/20 rounded-md px-md py-sm text-text-primary focus:outline-none focus:border-accent/40 transition-smooth"
            placeholder="https://api.yourservice.com/v1"
          />
        </div>

        <div className="pt-md border-t border-bg">
          <button
            type="submit"
            disabled={!isConnected || isSubmitting}
            className="w-full bg-accent text-bg px-xl py-md rounded-md font-semibold shadow-button hover:bg-accent/90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-sm"
          >
            <PlusCircleIcon className="w-5 h-5" />
            {isSubmitting ? 'Publishing...' : 'Publish API'}
          </button>
          {!isConnected && (
            <p className="text-text-secondary text-sm text-center mt-sm">
              Please connect your wallet to publish an API
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
