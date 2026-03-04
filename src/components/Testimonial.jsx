import React from 'react';
export default function Testimonial() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-24">
            <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden shrink-0 border-4 border-primary/20">
                    <img
                        className="w-full h-full object-cover"
                        alt="Professional portrait of a tech executive"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA03mNDboirHvKKy6CXENQK9BeElw1bIafaM34KUFcVNlkoIsujBVjYWLIqgCtuBWyveGcoFHUaQnkdSGyX4-Jk1uZwcOWe2xnXvCOE27AL9TQ_MhlrbzeymZ9RiNvM25m7gr2fe0UOeLyErhNTWBa0os-fxv8Ni0pXw0AozbE6STDlqIGVjMzaEhwo4bb0I9V2lI-rM69yU0fxq-cl9s0KVoVPMHTUCutrh_pHLu-z3eTxhMCh0wXvYlu4dD-FTJ80RK6h49BSSDLZ"
                    />
                </div>
                <div className="flex-1 space-y-6">
                    <div className="flex text-primary">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <span key={i} className="material-symbols-outlined">star</span>
                        ))}
                    </div>
                    <p className="text-2xl md:text-3xl font-medium leading-relaxed italic text-white">
                        "VoiceAI transformed our seasonal support spikes from a nightmare into a non-event. It sounds so human that our customers don't even realize they're talking to an agentic system."
                    </p>
                    <div>
                        <h4 className="text-xl font-bold">David Richardson</h4>
                        <p className="text-primary font-medium">Head of Operations, FinTech Global</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
