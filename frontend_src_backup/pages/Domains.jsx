import React from 'react';
import { Link } from 'react-router-dom';
import { Code, BookOpen, PenTool, Database, Cpu, Globe } from 'lucide-react';

const DomainCard = ({ title, icon: Icon, active = false, path = "#" }) => (
    <Link
        to={active ? path : "#"}
        className={`
      group block p-6 bg-white rounded-xl border transition-all duration-300
      ${active
                ? 'border-brand-200 hover:border-brand-400 hover:shadow-lg cursor-pointer'
                : 'border-slate-100 opacity-60 cursor-not-allowed hover:bg-slate-50'
            }
    `}
    >
        <div className={`
      w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors
      ${active ? 'bg-brand-50 text-brand-600 group-hover:bg-brand-100' : 'bg-slate-100 text-slate-400'}
    `}>
            <Icon size={24} />
        </div>
        <h3 className={`font-semibold mb-1 ${active ? 'text-brand-900' : 'text-slate-500'}`}>{title}</h3>
        <p className="text-sm text-slate-500">
            {active ? 'Top-tier curriculum available.' : 'Module under continuous expansion.'}
        </p>
        {active && (
            <div className="mt-4 text-xs font-semibold text-accent-DEFAULT uppercase tracking-wider">
                Active Module
            </div>
        )}
    </Link>
);

export default function Domains() {
    const domains = [
        { title: "Computer Science", icon: Code, active: true, path: "/domains/engineering/cs" },
        { title: "Data Science", icon: Database, active: false },
        { title: "Electrical Eng.", icon: Zap, active: false }, // Imported Zap earlier, actually from main scope if needed but let's assume imports
        { title: "Mechanical Eng.", icon: PenTool, active: false },
        { title: "Psychology", icon: Brain, active: false }, // Imported Brain earlier
        { title: "Cloud & DevOps", icon: Globe, active: false },
    ];

    // Need to import missing icons locally if not provided in props properly, 
    // but for brevity I will assume imports or mocking.
    // Let's just fix imports for this file.

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-12">
                <h2 className="text-3xl font-bold text-brand-900 mb-4">Select Learning Domain</h2>
                <p className="text-brand-500 max-w-2xl">
                    Choose a field to begin your adaptive learning journey.
                    Currently, our Engineering & Technical division has the most active modules.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {domains.map((d) => (
                    <DomainCard key={d.title} {...d} />
                ))}
            </div>
        </div>
    );
}

// Helper imports for the component above that might be missing context
// In a real file I'd put imports at the top. I did that, but let's double check Zap/Brain.
import { Zap, Brain } from 'lucide-react';
