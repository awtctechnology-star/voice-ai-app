import React from 'react';
export default function Steps() {
    const steps = [
        {
            id: 1,
            title: "1. Define Your Voice",
            description: "Choose from 50+ hyper-realistic human tones across 30 languages.",
            icon: "mic",
            highlight: false
        },
        {
            id: 2,
            title: "2. Upload Knowledge",
            description: "Sync your help docs, FAQs, and product manuals in seconds.",
            icon: "upload_file",
            highlight: false
        },
        {
            id: 3,
            title: "3. Go Live Instantly",
            description: "Deploy to your phone system and web chat with a single click.",
            icon: "rocket_launch",
            highlight: true
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-24 bg-primary/5 rounded-[3rem] mb-24">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">Launch Your Agent in 3 Steps</h2>
                <p className="text-slate-400 max-w-xl mx-auto">Get your first AI agent live on your business line in under 10 minutes.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                {/* Connection Lines (Desktop) */}
                <div className="hidden md:block absolute top-1/4 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 z-0"></div>

                {steps.map((step) => (
                    <div key={step.id} className="relative z-10 flex flex-col items-center text-center space-y-4">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${step.highlight ? 'bg-primary border-2 border-primary shadow-primary/40' : 'bg-background-dark border-2 border-primary shadow-primary/20'}`}>
                            <span className={`material-symbols-outlined ${step.highlight ? 'text-white' : 'text-primary'} text-3xl font-bold`}>{step.icon}</span>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-bold">{step.title}</h3>
                            <p className="text-slate-400 text-sm">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-16 text-center">
                <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-xl hover:scale-105 transition-transform shadow-xl shadow-primary/30">
                    Start Your Free Trial
                </button>
                <p className="mt-4 text-xs text-slate-500">No credit card required. 15 free minutes included.</p>
            </div>
        </div>
    );
}
