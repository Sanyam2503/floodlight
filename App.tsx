import React, { useState, useCallback } from 'react';
import { generateFloodlightPlan } from './services/geminiService';
import { GroundingSource, FloodlightActivity } from './types';
import Header from './components/Header';
import UrlInputForm from './components/UrlInputForm';
import PlanDisplay from './components/PlanDisplay';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('https://www.pfgaustralia.com.au/');
  const [plan, setPlan] = useState<FloodlightActivity[] | null>(null);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) {
      setError("Please enter a valid URL.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setPlan(null);
    setSources([]);

    try {
      const result = await generateFloodlightPlan(url);
      setPlan(result.plan);
      setSources(result.sources);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [url]);

  return (
    <div className="font-sans text-gray-100 min-h-screen p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <Header />
        <main>
          <div className="max-w-3xl mx-auto mb-8">
            <UrlInputForm
              url={url}
              setUrl={setUrl}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>
          <div className="bg-gray-800/70 p-6 rounded-xl shadow-lg backdrop-blur-sm border border-gray-700/50">
            <PlanDisplay
              plan={plan}
              sources={sources}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
