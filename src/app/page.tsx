"use client";

import { Menu, X, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-[var(--color-surface)] relative overflow-x-hidden pt-24">
      
      {/* WhatsApp Fixed Pill FAB */}
      <a 
        href="https://wa.me/27123456789?text=Hi%20Unique%20Woodworx,%20I'd%20like%20to%20discuss%20a%20custom%20project." 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white px-6 py-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] border-[3px] border-white transition-all flex items-center justify-center gap-3 cursor-pointer group button-magic-glow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 flex-shrink-0" fill="currentColor" />
        <span className="font-headline font-black uppercase tracking-widest text-sm pr-2">Chat with us</span>
      </a>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[var(--color-primary-container)] z-[60] flex flex-col justify-center items-center gap-12 transition-all duration-500 transform ${isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}>
        <X className="absolute top-8 right-12 w-10 h-10 text-white cursor-pointer hover:text-[var(--color-secondary)] transition-colors" onClick={() => setIsMenuOpen(false)} />
        <a href="#portfolio" onClick={() => setIsMenuOpen(false)} className="font-headline text-5xl font-black text-white hover:text-[var(--color-secondary)] uppercase tracking-tight">Work</a>
        <a href="#process" onClick={() => setIsMenuOpen(false)} className="font-headline text-5xl font-black text-white hover:text-[var(--color-secondary)] uppercase tracking-tight">Process</a>
        <a href="#contact" onClick={() => setIsMenuOpen(false)} className="font-headline text-5xl font-black text-white hover:text-[var(--color-secondary)] uppercase tracking-tight">Contact</a>
      </div>

      {/* TopNavBar Component */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#1B224B]">
        <div className="w-full flex justify-between items-center h-24" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
          <a href="#" className="text-2xl font-black tracking-tighter text-white uppercase font-headline">Unique Woodworx</a>
          <nav className="hidden md:flex gap-12">
            <a className="font-headline uppercase tracking-tighter font-black transition-colors duration-200 text-white hover:text-[var(--color-secondary)]" href="#portfolio">Work</a>
            <a className="font-headline uppercase tracking-tighter font-black transition-colors duration-200 text-white hover:text-[var(--color-secondary)]" href="#process">Process</a>
            <a className="font-headline uppercase tracking-tighter font-black transition-colors duration-200 text-white hover:text-[var(--color-secondary)]" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-6 text-white md:hidden">
            <Menu className="w-8 h-8 cursor-pointer" onClick={() => setIsMenuOpen(true)} />
          </div>
        </div>
      </header>

      {/* Hero Section: Split Layout */}
      <section className="flex flex-col lg:flex-row lg:min-h-[90vh] w-full items-stretch relative bg-[var(--color-surface)] birch-texture border-b border-[var(--color-surface-variant)] overflow-hidden">
        {/* Left: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center py-24 md:py-32 relative z-20" style={{ paddingLeft: 'clamp(2rem, 10vw, 12rem)', paddingRight: 'clamp(2rem, 5vw, 6rem)' }}>
          <div className="relative z-10 pb-24">
            <p className="font-script text-7xl md:text-[10rem] text-[var(--color-secondary)] leading-none mb-[-0.3em] drop-shadow-lg reveal-left hover:scale-105 transition-transform duration-500 cursor-default">Bespoke</p>
            <h1 className="font-headline font-black text-[18vw] lg:text-[13vw] whitespace-nowrap leading-[0.85] tracking-tighter uppercase text-[var(--color-primary-container)] drop-shadow-[0_20px_40px_rgba(27,34,75,0.3)] z-30 relative reveal-left delay-100 hover:tracking-wide transition-all duration-700 cursor-default">
              PRECISION
            </h1>
            <p className="mt-10 text-[var(--color-on-surface-variant)] font-body text-lg md:text-xl font-bold leading-relaxed max-w-md reveal-left delay-200">
              HEIRLOOM FURNITURE ARCHITECTED WITH INDUSTRIAL RIGOR AND ARTISAN SOUL.
            </p>
            <div className="mt-12 reveal-left delay-300 inline-block p-2">
              <a href="#contact" className="inline-block bg-[var(--color-secondary)] text-white px-12 py-6 font-headline font-black uppercase tracking-widest text-xl btn-cut cursor-pointer block w-max button-magic-glow">
                Commission Now
              </a>
            </div>
          </div>
        </div>
        
        {/* Right: Full-bleed Image */}
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-full bg-[var(--color-primary-container)] relative z-10 reveal-right delay-200 lg:absolute lg:right-0 lg:top-0 h-full group">
           <img 
            alt="Artisanal wood workshop" 
            className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8XOBdXrHGJ9IPXWdw9eJonqJSQelFS8dv5Idoj7EtmF32y6JN8E2Yj1vU5l75pew9c9O_9YNW114c3XNNlHo66ee9-jdHvkdrERR5DH6gdnNipzGcdrziiE-_vESJL_pdW_0g_qfS_ABvbJy-7z4b72FDtAdLxmIB6MuNvWck4HVcq96N2OFFK-dSHxcEJUJE-V8j80wVkLpOhOkA7vNhetdCuZNpzGRqQC1B0x2t7eSRGwl1jQY5q8hSLqQ_MFo3AOqF3ZZyDZg3"
          />
        </div>
        
        {/* Brutalist Marquee over the image */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden z-40 bg-[var(--color-primary-container)]/90 backdrop-blur-md py-4 text-white border-t border-white/20 reveal-up delay-400">
          <div className="flex whitespace-nowrap animate-marquee hover:text-[var(--color-secondary)] transition-colors duration-500 cursor-crosshair">
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">NO AI SLOP</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BESPOKE ARCHITECTURE</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">CRAFTED IN CAPE TOWN</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">NO AI SLOP</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BESPOKE ARCHITECTURE</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">CRAFTED IN CAPE TOWN</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">NO AI SLOP</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BESPOKE ARCHITECTURE</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">CRAFTED IN CAPE TOWN</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">NO AI SLOP</span>•
          </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* Process Strip */}
      <section id="process" className="bg-[var(--color-surface-container-low)] border-y border-[var(--color-surface-variant)] py-32 md:py-40 relative z-10" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[120rem] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 w-full">
          {/* Step 1 */}
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:-translate-x-2 reveal-up border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 01</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Trees</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">ETHICALLY SOURCED TIMBER FROM LOCAL MILLS.</p>
          </div>
          {/* Step 2 */}
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:-translate-x-2 reveal-up delay-100 border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 02</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Saw</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">ROUGH CUTTING TO REVEAL THE HIDDEN GRAIN.</p>
          </div>
          {/* Step 3 */}
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:translate-x-2 reveal-up delay-200 border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 03</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Drafting</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">MATHEMATICAL RIGOR MEETS HAND-DRAWN FLOW.</p>
          </div>
          {/* Step 4 */}
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:translate-x-2 reveal-up delay-300 border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 04</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Finished</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">BURNISHED WITH NATURAL OILS AND CARE.</p>
          </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* Gallery: Tightened Header & Fully Extended Grid */}
      <section id="portfolio" className="bg-[var(--color-primary-container)] py-24 md:py-32 birch-texture relative z-10 w-full" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[120rem] mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <h2 className="font-headline text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-none tracking-tighter reveal-left drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
              The Portfolio
            </h2>
            <div className="text-[var(--color-secondary)] font-headline font-black text-xl md:text-2xl mb-2 underline decoration-4 underline-offset-8 cursor-pointer hover:text-white hover:scale-105 transition-all reveal-right delay-100">
              VIEW ALL WORKS
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[350px]">
            {/* Image 1 - Large Feature */}
            <div className="lg:col-span-2 lg:row-span-2 saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500">
              <img 
                alt="Walnut table" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBSsZqmGxmp_OM8ieuRi-_ot35CED4whm909empEC0V8AZepQpL00rhpXs7AYyAkNb-lGAWtynY6qwYcgpUS0j58pOIa2MpSkxeknczDRQStk2FPnLt_6FaiFWfUytr4ShyvAYf7pVJkjwyY02Jq7GCRstkVgj9xBCcFIxzFnx73-LCYi5qe79tqDNjCQUn7L2p2MwafGmGOYqUJKb3122Hv41ZmY76RNnaG3agvgiNM70CKJjqARZTsBDfiQ_-Hs0xNMIcyxcgtQa"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              <div className="absolute bottom-10 left-10 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <span className="bg-[var(--color-secondary)] text-white font-headline px-4 py-2 uppercase font-black text-sm block w-max mb-3 shadow-lg">Walnut / Steel</span>
                <h4 className="text-white font-headline text-4xl lg:text-5xl font-black uppercase drop-shadow-xl">The Monolith Table</h4>
              </div>
            </div>
            
            {/* Image 2 - Tall Vertical */}
            <div className="lg:col-span-1 lg:row-span-2 saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale delay-100 shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500">
              <img 
                alt="Custom bookshelf" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOTgq3WY5nSvWiZiXJh6AQjvc3H9_CSY8ipurKvM_gzX0Ewotj9KoAhrbexYT6PfX5mn3fDcOp5gq-AqoJ6611hFl-YW8W5kWMdTFSpGltNYcadg0ZZgy0bN3JwngmHPaibwmngN2GPJpmV5UYVnzFUvIV57VewVM3R0u9HJcZSX99QrAf77T3_K1_mXRyQlZnbi5URVtqwN3SVNHFtXwVxEi0uSq91wCOvsQldqEgr9i_0iN8Z0Tehriw_AHceAu4vWsyafQiUJp3"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              <div className="absolute bottom-8 left-8 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <span className="bg-[var(--color-secondary)] text-white font-headline px-4 py-2 uppercase font-black text-xs block w-max mb-2 shadow-lg">White Oak</span>
                <h4 className="text-white font-headline text-3xl font-black uppercase drop-shadow-xl">Library 04</h4>
              </div>
            </div>

            {/* Image 3 & 4 Stacked */}
            <div className="lg:col-span-1 grid grid-rows-2 gap-6 lg:row-span-2">
                <div className="saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale delay-200 shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500 h-full">
                  <img 
                    alt="Artisan stool" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDClIQTgD6th7O4KPZS3-SUc9MrbV_1SSNOw8Mkg3MWliPUmxSkd51TKHvvMyXxOjm2fbcOQTpYhDnPqdWAW_EiGcJejQctN30HceyEorolPtaIBLm2_aLQFCoptCvelJoaNPmGjAkX0f9ld5KuK2OoqBTCz9VbD63EmWWwao9UVW_MEPFEVwRGfHBA5yo-CKNYKmjEf4hv4skAfJkKrHkTmgvx1jEKO6pG85-ZtTiNDfmgWpY9-uznpeBmDIidMMoC0IrIKfyCoVoq"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                  <div className="absolute bottom-8 left-8 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <h4 className="text-white font-headline text-2xl font-black uppercase drop-shadow-xl">Sculpted Seating</h4>
                  </div>
                </div>

                <div className="saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale delay-300 shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500 h-full">
                  <img 
                    alt="Cabinet install" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqXSldkFfFrjGZgo4ov8i_9KqDyNp6yHG8dsvUrU-NsOV8K4hLzfvxyjvvU95WPHQCthtMWNXR7aXdNMOBVUDt8kVxctwwn_aKqyzo8L3SveTxrYLQwhr4i5h6OuurieReLftbOdGhApG_wDPlsOiG3tXNay3lx3t_HB_iC0zZGMJgSEKem144zuVwViPXO_eo8TTfTVHzNkRMjwakYL61Jt4v5qzaNTWPYJJ3Eb4hB2wfpK25XSf5d0GC673BeO8U4Evv4cev6Zfl"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                  <div className="absolute bottom-8 left-8 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <h4 className="text-white font-headline text-2xl font-black uppercase drop-shadow-xl">Kitchenry</h4>
                  </div>
                </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* --- INTEGRATION 1: THE VISUAL LOG (Instagram) --- */}
      <section className="bg-[var(--color-surface)] py-24 md:py-32 border-y border-[var(--color-surface-variant)] relative z-10" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[100rem] mx-auto flex flex-col md:flex-row gap-16 items-center">
           <div className="w-full md:w-1/3 flex flex-col items-start px-2">
              <h3 className="font-headline text-6xl md:text-7xl font-black uppercase text-[var(--color-primary-container)] mb-8 leading-none reveal-left drop-shadow-lg">
                The<br/>Visual Log
              </h3>
              <p className="font-body text-xl font-bold text-[var(--color-on-surface-variant)] max-w-sm mb-12 reveal-left delay-100">
                FROM RAW OFF-CUTS TO FINISHED ARCHITECTURE. DOCUMENTING THE JOURNEY IN REAL-TIME.
              </p>
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="text-[var(--color-secondary)] font-headline font-black text-xl md:text-2xl uppercase underline decoration-4 underline-offset-8 hover:text-[var(--color-primary-container)] hover:gap-2 transition-all reveal-left delay-200 flex items-center group">
                @uniquewoodworxsa
              </a>
           </div>

           <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="bg-[var(--color-surface-container-high)] saw-cut w-full aspect-square relative overflow-hidden group cursor-pointer block reveal-scale delay-100 shadow-xl hover:shadow-[0_20px_50px_rgba(27,34,75,0.3)] transition-all hover:z-20">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOTgq3WY5nSvWiZiXJh6AQjvc3H9_CSY8ipurKvM_gzX0Ewotj9KoAhrbexYT6PfX5mn3fDcOp5gq-AqoJ6611hFl-YW8W5kWMdTFSpGltNYcadg0ZZgy0bN3JwngmHPaibwmngN2GPJpmV5UYVnzFUvIV57VewVM3R0u9HJcZSX99QrAf77T3_K1_mXRyQlZnbi5URVtqwN3SVNHFtXwVxEi0uSq91wCOvsQldqEgr9i_0iN8Z0Tehriw_AHceAu4vWsyafQiUJp3" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" alt="Instagram Log 1"/>
              </a>
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="bg-[var(--color-surface-container-high)] saw-cut w-full aspect-square relative overflow-hidden group cursor-pointer block hidden sm:block reveal-scale delay-200 shadow-xl hover:shadow-[0_20px_50px_rgba(27,34,75,0.3)] transition-all hover:z-20">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDClIQTgD6th7O4KPZS3-SUc9MrbV_1SSNOw8Mkg3MWliPUmxSkd51TKHvvMyXxOjm2fbcOQTpYhDnPqdWAW_EiGcJejQctN30HceyEorolPtaIBLm2_aLQFCoptCvelJoaNPmGjAkX0f9ld5KuK2OoqBTCz9VbD63EmWWwao9UVW_MEPFEVwRGfHBA5yo-CKNYKmjEf4hv4skAfJkKrHkTmgvx1jEKO6pG85-ZtTiNDfmgWpY9-uznpeBmDIidMMoC0IrIKfyCoVoq" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" alt="Instagram Log 2"/>
              </a>
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="bg-[var(--color-surface-container-high)] saw-cut w-full aspect-square relative overflow-hidden group cursor-pointer block hidden lg:block reveal-scale delay-300 shadow-xl hover:shadow-[0_20px_50px_rgba(27,34,75,0.3)] transition-all hover:z-20">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBSsZqmGxmp_OM8ieuRi-_ot35CED4whm909empEC0V8AZepQpL00rhpXs7AYyAkNb-lGAWtynY6qwYcgpUS0j58pOIa2MpSkxeknczDRQStk2FPnLt_6FaiFWfUytr4ShyvAYf7pVJkjwyY02Jq7GCRstkVgj9xBCcFIxzFnx73-LCYi5qe79tqDNjCQUn7L2p2MwafGmGOYqUJKb3122Hv41ZmY76RNnaG3agvgiNM70CKJjqARZTsBDfiQ_-Hs0xNMIcyxcgtQa" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" alt="Instagram Log 3"/>
              </a>
           </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* --- INTEGRATION 2: TESTIMONIALS (Centered with Flex/Snap Carousel) --- */}
      <section className="bg-[#1B224B] py-24 md:py-32 border-y border-[var(--color-outline-variant)] relative z-10 w-full overflow-hidden" style={{ paddingTop: 'clamp(4rem, 8vw, 10rem)', paddingBottom: 'clamp(4rem, 8vw, 10rem)' }}>
        <div className="w-full flex flex-col items-center justify-center text-center mb-16">
            <h3 className="font-headline text-5xl md:text-6xl lg:text-7xl font-black uppercase text-white mb-6 leading-none drop-shadow-2xl reveal-up">
              What our<br/>customers say
            </h3>
            <div className="flex items-center justify-center gap-2 mb-4 reveal-scale delay-100 transition-all hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(252,113,39,0.8)] cursor-pointer">
              <span className="text-[var(--color-secondary)] text-4xl">★★★★★</span>
            </div>
            <p className="font-headline font-black text-[var(--color-secondary)] uppercase text-base tracking-widest reveal-up delay-100 mb-10">
              5.0 Google Rating
            </p>
            <a href="https://www.google.com/maps/place/Unique+Woodworx+%26+Projects/@-33.8295575,18.7236199,15.75z/data=!4m6!3m5!1s0x42723b796a7574e9:0x1b0564fcad2f9571!8m2!3d-33.8229769!4d18.7252748!16s%2Fg%2F11sg7__3ky" target="_blank" rel="noreferrer" className="inline-block border-2 border-white text-white px-10 py-5 font-headline font-black uppercase tracking-widest text-sm hover:bg-white hover:text-[#1B224B] hover:shadow-[0_10px_30px_rgba(255,255,255,0.3)] hover:-translate-y-1 transition-all rounded-sm reveal-up delay-200">
              Read All Reviews
            </a>
        </div>
        
        {/* Horizontal Carousel (Scrollable) */}
        <div className="w-full overflow-x-auto snap-x snap-mandatory flex gap-8 pb-12 px-8 lg:px-[10vw] hide-scrollbar reveal-right delay-200">
            {/* Card 1 */}
            <div className="flex-none w-[85vw] md:w-[45vw] lg:w-[30vw] snap-center bg-[var(--color-surface)] p-12 flex flex-col justify-between min-h-[350px] shadow-2xl border border-[var(--color-outline-variant)] hover:-translate-y-3 transition-transform duration-500 hover:border-[var(--color-secondary)] hover:shadow-[0_20px_50px_rgba(252,113,39,0.15)] group">
                <p className="font-body text-xl text-[var(--color-on-background)] font-bold leading-relaxed mb-10 group-hover:text-[var(--color-primary-container)] transition-colors duration-300">"Phenomenal craftsmanship. The team at Unique Woodworx designed a custom boardroom table that completely transformed our office. Precision at its finest."</p>
                <div className="font-headline font-black uppercase tracking-widest text-[var(--color-secondary)] text-sm border-t border-[var(--color-surface-variant)] pt-6 mt-auto">— J. Van Der Merwe</div>
            </div>
            
            {/* Card 2 */}
            <div className="flex-none w-[85vw] md:w-[45vw] lg:w-[30vw] snap-center bg-[var(--color-surface)] p-12 flex flex-col justify-between min-h-[350px] shadow-2xl border border-[var(--color-outline-variant)] hover:-translate-y-3 transition-transform duration-500 hover:border-[var(--color-secondary)] hover:shadow-[0_20px_50px_rgba(252,113,39,0.15)] group">
                <p className="font-body text-xl text-[var(--color-on-background)] font-bold leading-relaxed mb-10 group-hover:text-[var(--color-primary-container)] transition-colors duration-300">"Absolutely thrilled with the bespoke cabinetry. Their attention to detail and organic finish exceeded all our expectations."</p>
                <div className="font-headline font-black uppercase tracking-widest text-[var(--color-secondary)] text-sm border-t border-[var(--color-surface-variant)] pt-6 mt-auto">— S. Peterson</div>
            </div>
            
            {/* Card 3 */}
            <div className="flex-none w-[85vw] md:w-[45vw] lg:w-[30vw] snap-center bg-[var(--color-surface)] p-12 flex flex-col justify-between min-h-[350px] shadow-2xl border border-[var(--color-outline-variant)] hover:-translate-y-3 transition-transform duration-500 hover:border-[var(--color-secondary)] hover:shadow-[0_20px_50px_rgba(252,113,39,0.15)] group">
                <p className="font-body text-xl text-[var(--color-on-background)] font-bold leading-relaxed mb-10 group-hover:text-[var(--color-primary-container)] transition-colors duration-300">"Incredible attention to detail from drafting to finished product. A true investment in heirloom quality."</p>
                <div className="font-headline font-black uppercase tracking-widest text-[var(--color-secondary)] text-sm border-t border-[var(--color-surface-variant)] pt-6 mt-auto">— M. Botha</div>
            </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* CTA Section: Clean Form Style */}
      <section id="contact" className="bg-[var(--color-surface)] py-24 md:py-32 flex flex-col justify-center items-center border-y border-[var(--color-outline-variant)] relative z-10" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[100rem] mx-auto w-full flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          <div className="w-full lg:w-1/2 flex flex-col">
            <p className="font-body text-2xl font-extrabold text-[var(--color-primary-container)] leading-snug mb-8 uppercase reveal-left drop-shadow-sm">
              We don't just build furniture. We architect environments that last generations.
            </p>
            <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black text-[var(--color-primary-container)] uppercase leading-tight mb-8 reveal-left delay-100 relative group drop-shadow-lg">
              <span className="relative z-10 transition-transform duration-500 inline-block group-hover:-translate-y-3 group-hover:-rotate-2 group-hover:scale-105">Your space,</span><br/>
              <span className="relative z-10 transition-transform duration-500 delay-75 inline-block text-[var(--color-secondary)] group-hover:-translate-y-1 group-hover:rotate-1 group-hover:scale-105">Chiseled to order.</span>
            </h2>
            <div className="mb-12 reveal-left delay-200">
              <a href="mailto:studio@uniquewoodworx.co.za" className="font-headline font-black uppercase tracking-widest text-2xl lg:text-4xl text-[var(--color-primary-container)] hover:text-white hover:bg-[var(--color-secondary)] px-4 py-2 -ml-4 transition-all break-all block w-max mt-2 hover:shadow-[0_15px_30px_rgba(252,113,39,0.3)] hover:-translate-y-1">
                studio@uniquewoodworx.co.za
              </a>
            </div>
            <div className="font-script text-5xl text-[var(--color-secondary)] reveal-left delay-300 drop-shadow-md">
              Crafted in Cape Town.
            </div>
          </div>
          
          {/* Explicitly Styled White Contact Form */}
          <div className="w-full lg:w-1/2 bg-white p-12 md:p-16 relative reveal-right delay-200 shadow-[0_30px_80px_rgba(27,34,75,0.15)] border border-gray-200 rounded-lg hover:shadow-[0_40px_100px_rgba(27,34,75,0.25)] hover:-translate-y-2 transition-all duration-500 group">
            <div className="absolute top-0 right-0 p-8 lg:p-12 opacity-5 transition-opacity duration-700 pointer-events-none group-hover:opacity-10 group-hover:scale-125 transform">
              <span className="font-headline font-black text-7xl lg:text-[10rem] text-[var(--color-secondary)] leading-none">∡</span>
            </div>
            <h3 className="font-headline font-black text-[#1B224B] text-3xl md:text-4xl uppercase tracking-widest mb-10 relative z-10">Start a Project</h3>
            <form className="flex flex-col gap-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="relative group/input">
                 <input type="text" placeholder="YOUR NAME" className="w-full bg-white border-2 border-gray-200 p-5 text-[#1B224B] font-body font-bold placeholder:text-gray-400 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-4 focus:ring-[var(--color-secondary)]/10 transition-all text-lg rounded-sm hover:border-gray-300 shadow-sm" required />
              </div>
              <div className="relative group/input">
                 <input type="email" placeholder="YOUR EMAIL ADDRESS" className="w-full bg-white border-2 border-gray-200 p-5 text-[#1B224B] font-body font-bold placeholder:text-gray-400 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-4 focus:ring-[var(--color-secondary)]/10 transition-all text-lg rounded-sm hover:border-gray-300 shadow-sm" required />
              </div>
              <div className="relative group/input">
                 <textarea placeholder="TELL US ABOUT YOUR PROJECT" rows={5} className="w-full bg-white border-2 border-gray-200 p-5 text-[#1B224B] font-body font-bold placeholder:text-gray-400 focus:outline-none focus:border-[var(--color-secondary)] focus:ring-4 focus:ring-[var(--color-secondary)]/10 transition-all text-lg resize-none rounded-sm hover:border-gray-300 shadow-sm" required></textarea>
              </div>
              <button type="submit" className="mt-4 w-full bg-[#1B224B] text-white px-8 py-6 font-headline font-black uppercase tracking-widest text-xl button-magic-glow transition-all cursor-pointer rounded-sm border-none">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Footer Component */}
      <footer className="bg-[var(--color-surface-container-high)] py-24 w-full border-t flex flex-col justify-center border-[var(--color-surface-variant)]" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[100rem] mx-auto flex flex-col md:flex-row justify-between items-center w-full gap-12">
          <div className="font-body font-bold text-sm uppercase tracking-widest text-[var(--color-primary-container)] text-center md:text-left reveal-up">
            © 2024 UNIQUE WOODWORX. BUILT BY HAND.
          </div>
          <div className="flex flex-wrap justify-center gap-12 reveal-up delay-100">
            <a className="font-headline text-lg font-black uppercase tracking-widest text-[var(--color-primary-container)] hover:text-[var(--color-secondary)] hover:underline decoration-4 underline-offset-8 hover:scale-110 transition-all" href="https://www.instagram.com/uniquewoodworxsa/">Instagram</a>
            <a className="font-headline text-lg font-black uppercase tracking-widest text-[var(--color-primary-container)] hover:text-[var(--color-secondary)] hover:underline decoration-4 underline-offset-8 hover:scale-110 transition-all" href="#">Privacy</a>
            <a className="font-headline text-lg font-black uppercase tracking-widest text-[var(--color-primary-container)] hover:text-[var(--color-secondary)] hover:underline decoration-4 underline-offset-8 hover:scale-110 transition-all" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
