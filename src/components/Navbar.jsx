import React from 'react';
export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
            <div className="flex items-center gap-2">
                <div className="bg-primary p-1.5 rounded-lg">
                    <span className="material-symbols-outlined text-white text-2xl">record_voice_over</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight">VoiceAI</h2>
            </div>
            <div className="flex items-center gap-6">
                <a className="hidden md:block text-sm font-medium hover:text-primary transition-colors" href="#">Platform</a>
                <a className="hidden md:block text-sm font-medium hover:text-primary transition-colors" href="#">Pricing</a>
                <button className="text-sm font-bold border border-primary/20 px-4 py-2 rounded-lg hover:bg-primary/5 transition-colors">Login</button>
                <button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-lg hover:brightness-110 transition-all">Get Started</button>
            </div>
        </nav>
    );
}
