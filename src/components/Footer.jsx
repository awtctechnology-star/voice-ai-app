import React from 'react';
export default function Footer() {
    return (
        <footer className="border-t border-primary/10 py-12 px-4 shadow-[0_-1px_20px_rgba(236,19,19,0.05)]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <div className="bg-primary/20 p-1 rounded-lg">
                        <span className="material-symbols-outlined text-primary text-xl">record_voice_over</span>
                    </div>
                    <h2 className="text-lg font-bold">VoiceAI</h2>
                </div>
                <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
                    <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
                    <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
                    <a className="hover:text-primary transition-colors" href="#">API Docs</a>
                    <a className="hover:text-primary transition-colors" href="#">Contact Support</a>
                </div>
                <p className="text-sm text-slate-500">© 2024 VoiceAI Systems Inc. All rights reserved.</p>
            </div>
        </footer>
    );
}
