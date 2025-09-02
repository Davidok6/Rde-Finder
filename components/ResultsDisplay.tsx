
import React from 'react';
import type { RideOption } from '../types';
import { RideCard } from './RideCard';
import { CarIcon } from './icons';

interface ResultsDisplayProps {
  rideOptions: RideOption[];
  isLoading: boolean;
  error: string | null;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ rideOptions, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-brand-surface p-4 rounded-lg shadow-md animate-pulse flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-secondary rounded-lg"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-brand-secondary rounded w-1/3"></div>
              <div className="h-3 bg-brand-secondary rounded w-1/2"></div>
            </div>
            <div className="h-6 bg-brand-secondary rounded w-1/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg text-center">
        <p className="font-semibold">Oops! Something went wrong.</p>
        <p>{error}</p>
      </div>
    );
  }

  if (rideOptions.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-brand-surface rounded-lg">
        <CarIcon className="w-16 h-16 text-brand-secondary mx-auto mb-4" />
        <h3 className="text-xl font-semibold">Ready to ride?</h3>
        <p className="text-brand-secondary">Enter your locations above to find the best deals.</p>
      </div>
    );
  }

  const cheapestPrice = rideOptions[0]?.price;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Your Ride Options</h2>
      <div className="space-y-4">
        {rideOptions.map((option, index) => (
          <RideCard 
            key={index} 
            rideOption={option}
            isCheapest={option.price === cheapestPrice} 
          />
        ))}
      </div>
    </div>
  );
};
