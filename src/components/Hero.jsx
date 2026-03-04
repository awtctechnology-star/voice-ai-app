import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <div className="relative overflow-hidden">
            <div className="relative min-h-[600px] flex flex-col items-center justify-center text-center p-6 sm:p-12">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        className="w-full h-full object-cover opacity-30"
                        alt="Futuristic robotic interface with glowing red neural networks"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9cCPNekV72kL1Z5h6-3uPRwCzyQuXPJaKWdBYtoqVlIZp1_7skYYDstB_XTy8SRASPKv9gjtbqYzwJb2Eq2C8ED1q_IuKeapiW2HJjsq_x1emGUTMrqy_4zVOWY24NZomTp813VOeUQ03p8XoNkydsfwtJNqTlCPHRoDdZgF5C0MtN1iFW3CpRwTUjovXsZ6BFgkecEfLbWEPC_CQLodffHfGaKQ-lxYVohmCscgdj3hJp10OWz3wS7laWOzD2RBW1n9EOFBo7T8X"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 max-w-4xl mx-auto space-y-6"
                >
                    <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 px-3 py-1 rounded-full">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">New: Ultra-Low Latency Mode</span>
                    </div>
                    <h1 className="text-4xl sm:text-7xl font-bold leading-[1.1] tracking-tight text-white">
                        Your Customer Service, Now <span className="text-primary italic">Human-Like</span> and Infinite.
                    </h1>
                    <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        Experience the future of agentic autonomy with AI that sounds, thinks, and helps like a top-tier human agent. 24/7 coverage, zero wait times.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <button className="w-full sm:w-auto flex items-center justify-center gap-2 min-w-[200px] bg-primary text-white h-14 px-8 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20">
                            <span className="material-symbols-outlined">call</span>
                            Test a Live Agent
                        </button>
                        <button className="w-full sm:w-auto min-w-[200px] bg-white/10 text-white h-14 px-8 rounded-xl font-bold text-lg backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all">
                            View Demo Case
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
