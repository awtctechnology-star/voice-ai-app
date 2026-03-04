import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Testimonial from './components/Testimonial.jsx';
import Steps from './components/Steps.jsx';
import Footer from './components/Footer.jsx';

function App() {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-100 antialiased">
            <Navbar />
            <main>
                <Hero />
                <Stats />
                <Testimonial />
                <Steps />
            </main>
            <Footer />
        </div>
    );
}

export default App;
