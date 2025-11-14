import React, { useState } from 'react';

interface APIKeyModalProps {
  isOpen: boolean;
  onClose: (apiKey: string) => void;
  onSkip?: () => void;
}

const APIKeyModal: React.FC<APIKeyModalProps> = ({ isOpen, onClose, onSkip }) => {
  const [apiKey, setApiKey] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedKey = apiKey.trim();
    
    if (!trimmedKey) {
      setError('Please enter your API key');
      return;
    }
    
    if (trimmedKey.length < 10) {
      setError('API key seems too short. Please check and try again');
      return;
    }

    onClose(trimmedKey);
    setApiKey('');
    setError(null);
  };

  const handleSkip = () => {
    setApiKey('');
    setError(null);
    onSkip?.();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl shadow-cyan-500/20 w-full max-w-md">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">Add Your Gemini API Key</h2>
          <p className="text-slate-400 text-sm mb-6">
            To use the AI Judge, you'll need your own Gemini API key. Get one free at{' '}
            <a 
              href="https://ai.google.dev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline"
            >
              ai.google.dev
            </a>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="api-key" className="block text-sm font-medium text-slate-300 mb-2">
                Gemini API Key
              </label>
              <div className="relative">
                <input
                  id="api-key"
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(e) => {
                    setApiKey(e.target.value);
                    setError(null);
                  }}
                  placeholder="sk-..."
                  className="w-full rounded-lg border-0 bg-slate-700/50 py-2.5 px-3 text-slate-200 shadow-sm ring-1 ring-inset ring-slate-600 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                >
                  {showKey ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-400 bg-red-900/20 border border-red-700/50 rounded-lg p-3">
                {error}
              </p>
            )}

            <p className="text-xs text-slate-500">
              Your API key is stored locally in your browser and is never sent to our servers.
            </p>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleSkip}
                className="flex-1 rounded-lg border border-slate-600 text-slate-300 hover:text-slate-200 hover:border-slate-500 py-2.5 font-medium transition-colors"
              >
                Skip for Now
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white font-medium hover:opacity-90 py-2.5 transition-opacity"
              >
                Add API Key
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default APIKeyModal;
