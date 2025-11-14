import React, { useState, useCallback, useEffect } from 'react';
import { ChoreographyFeedback, UploadData, LiveAnalysisData } from './types';
import { analyzeChoreography, analyzeVideoPerformance } from './services/geminiService';
import Header from './components/Header';
import UploadForm from './components/UploadForm';
import LivePerformance from './components/LivePerformance';
import FeedbackDisplay from './components/FeedbackDisplay';
import Loader from './components/Loader';
import RockstarSplash from './components/RockstarSplash';
import APIKeyModal from './components/APIKeyModal';

type AnalysisData = UploadData | LiveAnalysisData;

const loadingMessages = [
  'Analyzing your moves, give us a moment!',
  'Calibrating the rhythm-o-meter...',
  'Measuring your star power...',
  'Syncing with the beat...',
  'Consulting with digital dance legends...',
  'Polishing our feedback...',
  'Unlocking your inner rockstar potential...',
];

const App: React.FC = () => {
  const [mode, setMode] = useState<'upload' | 'live'>('upload');
  const [feedback, setFeedback] = useState<ChoreographyFeedback | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
  const [apiKey, setApiKey] = useState<string>('');
  const [showAPIKeyModal, setShowAPIKeyModal] = useState<boolean>(false);

  useEffect(() => {
    const savedApiKey = localStorage.getItem('gemini_api_key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    } else {
      setShowAPIKeyModal(true);
    }
  }, []);

  useEffect(() => {
    if (isLoading) {
      let messageIndex = 0;
      const interval = setInterval(() => {
        messageIndex = (messageIndex + 1) % loadingMessages.length;
        setLoadingMessage(loadingMessages[messageIndex]);
      }, 2500);

      return () => {
        clearInterval(interval);
        setLoadingMessage(loadingMessages[0]); // Reset for next time
      };
    }
  }, [isLoading]);


  const handleAnalysis = useCallback(async (data: AnalysisData) => {
    if (!apiKey) {
      setShowAPIKeyModal(true);
      return;
    }

    setIsLoading(true);
    setError(null);
    setFeedback(null);

    try {
      let result;
      if ('video' in data) {
        result = await analyzeVideoPerformance(data.video.base64, data.video.mimeType, data.description, apiKey);
      } else {
        result = await analyzeChoreography(data.image.base64, data.image.mimeType, data.description, apiKey);
      }
      setFeedback(result);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'Failed to get feedback from the AI judge. Please check your API key and try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [apiKey]);

  const handleReset = () => {
    setFeedback(null);
    setError(null);
    setIsLoading(false);
  };

  const handleAPIKeySubmit = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
    setShowAPIKeyModal(false);
  };

  const handleAPIKeySkip = () => {
    setShowAPIKeyModal(false);
  };

  const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
      onClick={onClick}
      className={`px-4 py-3 text-sm font-medium transition-colors rounded-t-lg -mb-px border-b-2
        ${active
          ? 'text-cyan-400 border-cyan-400'
          : 'text-slate-400 border-transparent hover:text-slate-200 hover:border-slate-500'
        }`}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-slate-900 min-h-screen text-white antialiased">
      <Header onSettingsClick={() => setShowAPIKeyModal(true)} />
      <APIKeyModal
        isOpen={showAPIKeyModal}
        onClose={handleAPIKeySubmit}
        onSkip={handleAPIKeySkip}
      />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          {!feedback && !isLoading && !error && (
             <div className="bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-slate-700 shadow-2xl shadow-cyan-500/10">
                <div className="flex border-b border-slate-700 mb-6 space-x-2">
                    <TabButton active={mode === 'upload'} onClick={() => setMode('upload')}>Analyze by Image</TabButton>
                    <TabButton active={mode === 'live'} onClick={() => setMode('live')}>Analyze by Video</TabButton>
                </div>
                {mode === 'upload' ? <UploadForm onAnalyze={handleAnalysis} /> : <LivePerformance onAnalyze={handleAnalysis} />}
            </div>
          )}

          {isLoading && (
            <div className="text-center">
              <Loader />
              <h2 className="text-3xl font-semibold text-cyan-400 mt-4 tracking-wider">AI Judge is Reviewing...</h2>
              <p className="text-slate-400 mt-2">{loadingMessage}</p>
            </div>
          )}
          
          {error && (
            <div className="text-center bg-red-900/50 border border-red-700 p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-red-400">An Error Occurred</h2>
              <p className="mt-2 text-red-200">{error}</p>
              <button
                onClick={handleReset}
                className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Try Again
              </button>
            </div>
          )}

          {feedback && !isLoading && (
            <>
              {feedback.finalScore >= 85 && <RockstarSplash />}
              <FeedbackDisplay feedback={feedback} onReset={handleReset} />
            </>
          )}
        </div>
      </main>
      <footer className="text-center py-4 text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} ChoreoRockstar. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
