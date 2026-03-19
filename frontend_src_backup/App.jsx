import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Landing from './pages/Landing';
import Domains from './pages/Domains';
import TopicSelection from './pages/TopicSelection';
import AdaptiveQuiz from './pages/AdaptiveQuiz';
import AnalyticsDashboard from './pages/AnalyticsDashboard';

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-brand-50">
                <header className="bg-white border-b border-brand-100 sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-brand-800 rounded-lg flex items-center justify-center text-white font-bold text-lg">E</div>
                            <span className="text-xl font-bold tracking-tight text-brand-900">EduPulse</span>
                        </Link>
                        <nav className="flex gap-6 text-sm font-medium text-brand-600">
                            <Link to="/domains" className="hover:text-brand-800 transition-colors">Domains</Link>
                            <Link to="/analytics-demo" className="hover:text-brand-800 transition-colors">Analytics Reference</Link>
                        </nav>
                    </div>
                </header>

                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Landing />} />
                        <Route path="/domains" element={<Domains />} />
                        <Route path="/domains/engineering/cs" element={<TopicSelection />} />
                        <Route path="/learn/dsa/adaptive" element={<AdaptiveQuiz />} />
                        <Route path="/analytics/:sessionId" element={<AnalyticsDashboard />} />
                        {/* Fallback route for demo analytics */}
                        <Route path="/analytics-demo" element={<AnalyticsDashboard demoMode={true} />} />
                    </Routes>
                </main>

                <footer className="bg-brand-900 text-brand-200 py-12">
                    <div className="max-w-7xl mx-auto px-4 text-center text-sm">
                        <p className="mb-2">EduPulse Adaptive Intelligence Engine</p>
                        <p className="opacity-60">Research Prototype v0.1 • Powered by Reinforcement Learning</p>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
