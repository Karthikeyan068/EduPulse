import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Database, Grid, Layers, Server, Cpu } from 'lucide-react';

const TopicItem = ({ title, active = false, path = "#" }) => (
    <Link
        to={active ? path : "#"}
        className={`
            block p-4 rounded-lg border flex items-center justify-between transition-all
            ${active
                ? 'bg-white border-brand-200 hover:border-brand-400 hover:shadow-md cursor-pointer'
                : 'bg-slate-50 border-slate-100 opacity-60 cursor-not-allowed'
            }
        `}
    >
        <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${active ? 'bg-success' : 'bg-slate-300'}`}></div>
            <span className={`font-medium ${active ? 'text-brand-900' : 'text-slate-500'}`}>{title}</span>
        </div>
        {active && <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-1 rounded">Start Module</span>}
    </Link>
);

export default function TopicSelection() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <Link to="/domains" className="flex items-center gap-2 text-brand-500 mb-8 hover:text-brand-800 transition-colors">
                <ArrowLeft size={18} /> Back to Domains
            </Link>

            <div className="flex items-center gap-4 mb-2">
                <div className="w-10 h-10 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center">
                    <Grid size={24} />
                </div>
                <h1 className="text-2xl font-bold text-brand-900">Computer Science & Engineering</h1>
            </div>
            <p className="ml-14 text-brand-500 max-w-2xl mb-12">
                Select a core topic to begin deep adaptive tracing. Data Structures is currently the only active module for this prototype.
            </p>

            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Core Curriculum</h3>

                <TopicItem title="Data Structures & Algorithms" active={true} path="/learn/dsa/adaptive" />
                <TopicItem title="Database Management Systems" />
                <TopicItem title="Operating Systems" />
                <TopicItem title="Computer Networks" />
                <TopicItem title="System Design Fundamentals" />
            </div>
        </div>
    );
}
