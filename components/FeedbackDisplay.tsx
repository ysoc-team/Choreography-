import React from 'react';
import { ChoreographyFeedback, FeedbackCriterion } from '../types';

const ScoreGauge: React.FC<{ score: number, label: string }> = ({ score, label }) => {
    const circumference = 2 * Math.PI * 45; // r=45
    const offset = circumference - (score / 100) * circumference;

    let colorClass = 'text-green-400 stroke-green-400';
    if (score < 50) colorClass = 'text-red-400 stroke-red-400';
    else if (score < 75) colorClass = 'text-yellow-400 stroke-yellow-400';

    return (
        <div className="relative flex flex-col items-center justify-center">
            <svg className="w-28 h-28 transform -rotate-90">
                <circle className="stroke-slate-700" strokeWidth="8" fill="transparent" r="45" cx="56" cy="56" />
                <circle
                    className={`transition-all duration-1000 ease-out ${colorClass}`}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    fill="transparent"
                    r="45"
                    cx="56"
                    cy="56"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className={`text-3xl font-bold ${colorClass}`}>{score}</span>
                <span className="text-xs text-slate-400">{label}</span>
            </div>
        </div>
    );
};

const FeedbackCard: React.FC<{ title: string, criterion: FeedbackCriterion }> = ({ title, criterion }) => (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex flex-col md:flex-row items-center gap-4 h-full">
        <ScoreGauge score={criterion.score} label={title} />
        <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-semibold text-cyan-400">{title}</h3>
            <p className="text-slate-300 mt-1">{criterion.feedback}</p>
        </div>
    </div>
);

const DancerProfile: React.FC<{ age: string; comparison: string; }> = ({ age, comparison }) => (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg text-center">
        <h3 className="text-2xl font-semibold text-cyan-400 mb-4 tracking-wide">Dancer Profile</h3>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
            <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-fuchsia-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <div>
                    <p className="text-sm text-slate-400">Apparent Age Range</p>
                    <p className="text-lg font-bold text-slate-200">{age}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-fuchsia-400" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <div>
                    <p className="text-sm text-slate-400">Rockstar Comparison</p>
                    <p className="text-lg font-bold text-slate-200">{comparison}</p>
                </div>
            </div>
        </div>
    </div>
);


const FeedbackDisplay: React.FC<{ feedback: ChoreographyFeedback; onReset: () => void; }> = ({ feedback, onReset }) => {
    const { finalScore, overallImpression, rockstarTip, celebrityComparison, apparentAgeRange } = feedback;
    
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
                <h2 className="text-2xl text-slate-400 tracking-wide">Final Score</h2>
                <p className={`text-8xl font-bold my-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500`}>{finalScore}</p>
                <p className="text-slate-300 max-w-2xl mx-auto">{overallImpression}</p>
            </div>

            <DancerProfile age={apparentAgeRange} comparison={celebrityComparison} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <FeedbackCard title="Creativity" criterion={feedback.creativity} />
                <FeedbackCard title="Technical Skill" criterion={feedback.technicalSkill} />
                <FeedbackCard title="Musicality" criterion={feedback.musicality} />
                <FeedbackCard title="Stage Presence" criterion={feedback.stagePresence} />
                <FeedbackCard title="Uniqueness" criterion={feedback.uniqueness} />
                <FeedbackCard title="Costume" criterion={feedback.costume} />
            </div>

            <div className="bg-gradient-to-br from-cyan-900/50 to-fuchsia-900/50 p-6 rounded-2xl border border-cyan-700/50 text-center">
                <h3 className="text-2xl font-bold text-cyan-300">⭐ Rockstar Tip!</h3>
                <p className="text-lg text-slate-200 mt-2 italic">"{rockstarTip}"</p>
            </div>

            <div className="text-center pt-4">
                <button
                    onClick={onReset}
                    className="bg-slate-700 hover:bg-slate-600 text-cyan-300 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                    Analyze Another Dance
                </button>
            </div>
        </div>
    );
};

export default FeedbackDisplay;
