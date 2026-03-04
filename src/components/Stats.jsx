import React from 'react';
export default function Stats() {
    const stats = [
        {
            value: "30%",
            label: "Cost Reduction",
            description: "Automate repetitive queries and slash operational overhead instantly.",
            sub: "-30% Average",
            icon: "trending_down"
        },
        {
            value: "80%",
            label: "Wait Time Improvement",
            description: "Every caller is answered on the first ring. No more queues.",
            sub: "-80% Wait Time",
            icon: "bolt"
        },
        {
            value: "98%",
            label: "CSAT Rating",
            description: "Users prefer our AI over standard outsourced support tiers.",
            sub: "Industry Leading",
            icon: "thumb_up"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-background-dark border border-primary/20 p-8 rounded-2xl shadow-2xl flex flex-col items-center text-center group hover:border-primary/50 transition-colors">
                        <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary flex items-center justify-center mb-4">
                            <span className="text-2xl font-bold text-primary">{stat.value}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{stat.label}</h3>
                        <p className="text-slate-400 text-sm">{stat.description}</p>
                        <span className="mt-4 text-primary font-bold flex items-center gap-1">
                            <span className="material-symbols-outlined">{stat.icon}</span> {stat.sub}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
