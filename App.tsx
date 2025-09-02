
import React, { useState, useCallback } from 'react';
import { findRides } from './services/geminiService';
import type { RideOption } from './types';
import { ResultsDisplay } from './components/ResultsDisplay';
import { CarIcon, MapPinIcon, SearchIcon } from './components/icons';

const App: React.FC = () => {
  const [pickup, setPickup] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [rideOptions, setRideOptions] = useState<RideOption[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async () => {
    if (!pickup || !destination) {
      setError('Please enter both a pickup location and a destination.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRideOptions([]);

    try {
      const results = await findRides(pickup, destination);
      setRideOptions(results);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch ride options. The AI might be busy, please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [pickup, destination]);

  return (
    <div className="bg-brand-dark min-h-screen text-brand-light font-sans">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
             <CarIcon className="w-10 h-10 text-brand-primary" />
            <h1 className="text-4xl font-bold tracking-tight">Ride Finder <span className="text-brand-primary">NG</span></h1>
          </div>
          <p className="text-brand-secondary text-lg">Find the cheapest ride across Uber, Bolt & more in Nigeria.</p>
        </header>

        <main>
          <div className="bg-brand-surface p-6 rounded-lg shadow-lg mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <MapPinIcon className="absolute top-1/2 -translate-y-1/2 left-3 w-5 h-5 text-brand-secondary" />
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Enter pickup location (e.g., Ikeja City Mall)"
                  className="w-full bg-brand-dark border border-brand-secondary rounded-md p-3 pl-10 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                />
              </div>
              <div className="relative">
                <MapPinIcon className="absolute top-1/2 -translate-y-1/2 left-3 w-5 h-5 text-brand-secondary" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination (e.g., Lekki Phase 1)"
                  className="w-full bg-brand-dark border border-brand-secondary rounded-md p-3 pl-10 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                />
              </div>
            </div>
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="w-full bg-brand-primary text-brand-dark font-bold py-3 px-4 rounded-md flex items-center justify-center gap-2 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </>
              ) : (
                <>
                  <SearchIcon className="w-5 h-5" />
                  Find Cheapest Ride
                </>
              )}
            </button>
          </div>
          
          <ResultsDisplay 
            rideOptions={rideOptions} 
            isLoading={isLoading}
            error={error}
          />
        </main>

        <footer className="text-center mt-12 text-brand-secondary text-sm">
            <p>&copy; {new Date().getFullYear()} Ride Finder Nigeria. All price estimates are AI-generated for comparison purposes.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
