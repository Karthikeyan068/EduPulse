import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Brain, Activity, HelpCircle, ChevronRight, BarChart3, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Configure Axios
const api = axios.create({
    baseURL: 'http://localhost:8000/api',
});

export default function AdaptiveQuiz() {
    const navigate = useNavigate();
    const [sessionId, setSessionId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentQuestion, setCurrentQuestion] = useState(null);

    // State related to answering
    const [selectedOption, setSelectedOption] = useState(null);
    const [feedback, setFeedback] = useState(null); // { correct: bool, text: str, full_data: ... }
    const [startTime, setStartTime] = useState(Date.now());

    // RL Panel State
    const [isRLPanelOpen, setIsRLPanelOpen] = useState(true);
    const [rlData, setRlData] = useState(null);

    // Timer
    const [elapsed, setElapsed] = useState(0);
    const timerRef = useRef(null);

    useEffect(() => {
        startSession();
        return () => clearInterval(timerRef.current);
    }, []);

    useEffect(() => {
        if (currentQuestion && !feedback) {
            setStartTime(Date.now());
            setElapsed(0);
            timerRef.current = setInterval(() => {
                setElapsed(prev => prev + 1);
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }
    }, [currentQuestion, feedback]);

    const startSession = async () => {
        try {
            const res = await api.post('/session/start');
            setSessionId(res.data.session_id);
            fetchNextQuestion(res.data.session_id);
        } catch (err) {
            console.error("Failed to start session", err);
        }
    };

    const fetchNextQuestion = async (sid) => {
        try {
            setLoading(true);
            const res = await api.get(`/session/${sid}/next`);
            if (res.data.status === 'complete') {
                navigate(`/analytics/${sid}`);
                return;
            }
            setCurrentQuestion(res.data.question);
            setSelectedOption(null);
            setFeedback(null);
        } catch (err) {
            console.error("Failed to fetch q", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!selectedOption) return;

        const timeTaken = (Date.now() - startTime) / 1000;

        try {
            const res = await api.post('/session/submit', {
                session_id: sessionId,
                question_id: currentQuestion.id,
                answer: selectedOption,
                time_taken: timeTaken
            });

            setFeedback({
                correct: res.data.correct,
                text: res.data.explanation,
                correct_answer: res.data.correct_answer
            });
            setRlData(res.data.rl_data);

        } catch (err) {
            console.error(err);
        }
    };

    const handleNext = () => {
        fetchNextQuestion(sessionId);
    };

    if (loading && !currentQuestion) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
                <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
                <p className="text-brand-500 animate-pulse">Initializing Adaptive Engine...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-4 gap-8">
            {/* Main Quiz Area */}
            <div className="lg:col-span-3 space-y-6">

                {/* Header Stats */}
                <div className="flex items-center justify-between text-brand-500 text-sm">
                    <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold
                            ${currentQuestion?.difficulty === 1 ? 'bg-green-100 text-green-700' :
                                currentQuestion?.difficulty === 2 ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'}
                         `}>
                            {currentQuestion?.difficulty === 1 ? 'Fundamental' :
                                currentQuestion?.difficulty === 2 ? 'Intermediate' : 'Advanced'} Level
                        </span>
                        <span className="text-slate-300">|</span>
                        <span className="flex items-center gap-1"><Brain size={14} /> {currentQuestion?.concept}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono">
                        <Clock size={16} /> {Math.floor(elapsed / 60)}:{(elapsed % 60).toString().padStart(2, '0')}
                    </div>
                </div>

                {/* Question Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-brand-100 p-8 min-h-[400px] flex flex-col relative overflow-hidden">
                    <h2 className="text-xl font-medium text-brand-900 leading-relaxed mb-8">
                        {currentQuestion?.question}
                    </h2>

                    <div className="space-y-3 mb-8 flex-grow">
                        {currentQuestion?.options.map((opt) => {
                            let statusClass = "border-brand-200 hover:bg-brand-50 hover:border-brand-300";
                            if (feedback) {
                                if (opt === feedback.correct_answer) statusClass = "bg-green-50 border-green-500 text-green-800";
                                else if (opt === selectedOption && !feedback.correct) statusClass = "bg-red-50 border-red-300 text-red-800";
                                else statusClass = "border-slate-100 opacity-50";
                            } else if (selectedOption === opt) {
                                statusClass = "bg-brand-50 border-brand-500 ring-1 ring-brand-500";
                            }

                            return (
                                <button
                                    key={opt}
                                    onClick={() => !feedback && setSelectedOption(opt)}
                                    disabled={!!feedback}
                                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${statusClass}`}
                                >
                                    {opt}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-brand-50">
                        {feedback ? (
                            <div className="flex items-center gap-4 w-full justify-between">
                                <div className={`flex items-center gap-2 text-sm ${feedback.correct ? 'text-green-600' : 'text-brand-600'}`}>
                                    {feedback.correct ? <span className="font-bold">Correct.</span> : <span className="font-bold text-red-600">Incorrect.</span>}
                                    {feedback.text}
                                </div>
                                <button onClick={handleNext} className="btn-primary flex items-center gap-2">
                                    Next Concept <ChevronRight size={18} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex justify-end w-full">
                                <button
                                    onClick={handleSubmit}
                                    disabled={!selectedOption}
                                    className={`btn-primary ${!selectedOption && 'opacity-50 cursor-not-allowed'}`}
                                >
                                    Submit Answer
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Intelligence Panel */}
            <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-soft border border-brand-100 overflow-hidden sticky top-24">
                    <div className="p-4 bg-brand-900 text-brand-50 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Activity size={16} className="text-accent-DEFAULT" />
                            <span className="font-semibold text-sm">Adaptive Engine</span>
                        </div>
                        <div className="text-xs text-brand-300 font-mono">LIVE</div>
                    </div>

                    <div className="p-4 space-y-6">
                        {/* Status Block */}
                        <div>
                            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Inferred State</p>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Mastery</span>
                                    <span className="font-mono text-brand-700">{rlData ? rlData.state_vector[0] : "0.00"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Emotion</span>
                                    <span className={`font-medium ${rlData?.state_vector[1] === "Frustrated" ? "text-red-500" :
                                            rlData?.state_vector[1] === "Engaged" ? "text-green-600" :
                                                "text-brand-600"
                                        }`}>
                                        {rlData ? rlData.state_vector[1] : "Analyzing..."}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Decision Block */}
                        {rlData && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="bg-brand-50 rounded-lg p-3 border border-brand-100"
                            >
                                <p className="text-xs uppercase tracking-wider text-brand-400 font-semibold mb-2">RL Agent Decision</p>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs">
                                        <span>Action:</span>
                                        <span className="font-semibold text-brand-800">{rlData.action}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span>Reward:</span>
                                        <span className={`font-mono ${rlData.reward >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            {rlData.reward > 0 ? '+' : ''}{rlData.reward}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 leading-relaxed">
                            <p>
                                The Q-Learning model updates probability weights after every interaction to optimize your learning curve.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
