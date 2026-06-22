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
    <main className="bg-[var(--color-surface)] relative pt-24" style={{ overflowX: 'clip' }}>

      {/* WhatsApp Fixed Pill FAB */}
      <a
        href="https://wa.me/27639206760?text=Hi%20Unique%20Woodworx,%20I'd%20like%20to%20discuss%20a%20custom%20project."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white px-6 py-4 shadow-[6px_6px_0px_var(--color-primary-container)] border-4 border-[var(--color-primary-container)] transition-all flex items-center justify-center gap-3 cursor-pointer group hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0px_var(--color-primary-container)]"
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
              <a href="#contact" className="inline-block bg-[var(--color-secondary)] text-white px-12 py-6 font-headline font-black uppercase tracking-widest text-xl border-4 border-transparent hover:border-[var(--color-primary-container)] shadow-[8px_8px_0px_var(--color-primary-container)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[4px_4px_0px_var(--color-primary-container)] cursor-pointer block w-max transition-all">
                Commission Now
              </a>
            </div>
          </div>
        </div>

        {/* Right: Full-bleed Image */}
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-full bg-[var(--color-primary-container)] relative z-10 reveal-right delay-200 lg:absolute lg:right-0 lg:top-0 h-full group">
           <img
            alt="Custom home bar by Unique Woodworx"
            className="w-full h-full object-cover [@media(hover:hover)]:grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
            src="/Screenshot%202026-06-17%20004736.png"
          />
        </div>

        {/* Brutalist Marquee over the image */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden z-40 bg-[var(--color-primary-container)]/90 backdrop-blur-md py-4 text-white border-t border-white/20 reveal-up delay-400">
          <div className="flex whitespace-nowrap animate-marquee hover:text-[var(--color-secondary)] transition-colors duration-500 cursor-crosshair">
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BUILT BY HAND</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BESPOKE ARCHITECTURE</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">CRAFTED IN CAPE TOWN</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BUILT BY HAND</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BESPOKE ARCHITECTURE</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">CRAFTED IN CAPE TOWN</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BUILT BY HAND</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BESPOKE ARCHITECTURE</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">CRAFTED IN CAPE TOWN</span>•
            <span className="font-headline font-black uppercase tracking-widest text-xl mx-8">BUILT BY HAND</span>•
          </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* Process Strip */}
      <section id="process" className="bg-[var(--color-surface-container-low)] border-y border-[var(--color-surface-variant)] py-32 md:py-40 relative z-10" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[120rem] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 w-full">
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:-translate-x-2 reveal-up border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 01</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Trees</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">ETHICALLY SOURCED TIMBER FROM LOCAL MILLS.</p>
          </div>
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:-translate-x-2 reveal-up delay-100 border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 02</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Saw</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">ROUGH CUTTING TO REVEAL THE HIDDEN GRAIN.</p>
          </div>
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:translate-x-2 reveal-up delay-200 border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 03</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Drafting</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">MATHEMATICAL RIGOR MEETS HAND-DRAWN FLOW.</p>
          </div>
          <div className="bg-[var(--color-surface)] p-12 lg:p-16 saw-cut shadow-md hover:shadow-2xl hover:-translate-y-4 hover:translate-x-2 reveal-up delay-300 border border-[var(--color-outline-variant)] hover:border-[var(--color-primary-container)] transition-all duration-500 group">
            <span className="font-headline text-[var(--color-primary-container)] text-base font-black uppercase tracking-widest block mb-8 opacity-70 group-hover:text-[var(--color-secondary)] transition-colors">Step 04</span>
            <h3 className="font-headline text-5xl font-black uppercase text-[var(--color-primary-container)] mb-6 drop-shadow-sm group-hover:scale-105 origin-left transition-transform duration-300">Finished</h3>
            <p className="text-[var(--color-on-surface-variant)] font-body text-lg font-bold leading-relaxed group-hover:text-[var(--color-primary-container)] transition-colors">BURNISHED WITH NATURAL OILS AND CARE.</p>
          </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* CNC Section */}
      <section className="bg-[var(--color-surface)] py-32 md:py-40 border-y border-[var(--color-surface-variant)] relative z-10" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[120rem] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center w-full">

          {/* Left: Text */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <span className="font-headline text-[var(--color-secondary)] text-base font-black uppercase tracking-widest block mb-6 reveal-left">New Capability — EXCITECH E3</span>
            <h2 className="font-headline text-5xl md:text-6xl lg:text-7xl font-black text-[var(--color-primary-container)] uppercase leading-tight mb-8 reveal-left delay-100 tracking-tighter">
              CNC<br/>Precision<br/>Routing
            </h2>
            <p className="font-body text-xl font-bold text-[var(--color-on-surface-variant)] mb-4 max-w-lg leading-relaxed reveal-left delay-200">
              An EXCITECH E3 CNC router now lives in the workshop — 1300×2400mm bed. Precision cutting for sheet goods, decorative panels, signage, and custom components. The same craftsmanship, at machine accuracy.
            </p>
            <p className="font-body text-base font-bold text-[var(--color-secondary)] mb-10 max-w-lg reveal-left delay-200 uppercase tracking-widest">
              Quotes available. Referrals welcome.
            </p>
            <div className="grid grid-cols-2 gap-3 reveal-left delay-300 max-w-lg">
              {['Wood', 'MDF', 'Melamine', 'Acrylic', 'ACM Boards', 'Cork', 'Signage', 'Cabinet Parts', 'Decorative Panels', 'Prototyping'].map((item) => (
                <div key={item} className="border-2 border-[var(--color-primary-container)] px-5 py-3 font-headline font-black uppercase tracking-widest text-sm text-[var(--color-primary-container)] hover:bg-[var(--color-primary-container)] hover:text-white transition-all duration-200 cursor-default">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-12 reveal-left delay-400">
              <a href="#contact" className="inline-block border-4 border-[var(--color-primary-container)] text-[var(--color-primary-container)] px-10 py-5 font-headline font-black uppercase tracking-widest text-base hover:bg-[var(--color-primary-container)] hover:text-white shadow-[6px_6px_0px_var(--color-secondary)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0px_var(--color-secondary)] transition-all">
                Get a CNC Quote
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="w-full lg:w-1/2 reveal-right delay-200">
            <div className="saw-cut relative overflow-hidden shadow-[16px_16px_0px_var(--color-secondary)] border-4 border-[var(--color-primary-container)] group">
              <img
                src="/Screenshot%202026-06-17%20004841.png"
                alt="Steel and wood console — Unique Woodworx precision craftsmanship"
                className="w-full h-[520px] object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            </div>
          </div>

        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* Gallery */}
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
            {/* Image 1 - Large Feature: Live-edge bed */}
            <div className="lg:col-span-2 lg:row-span-2 saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500">
              <img
                alt="Live-edge slab bed frame"
                className="w-full h-full object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                src="/Screenshot%202026-06-17%20004334.png"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              <div className="absolute bottom-10 left-10 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <span className="bg-[var(--color-secondary)] text-white font-headline px-4 py-2 uppercase font-black text-sm block w-max mb-3 shadow-lg">Live Edge Slab</span>
                <h4 className="text-white font-headline text-4xl lg:text-5xl font-black uppercase drop-shadow-xl">The Bed Frame</h4>
              </div>
            </div>

            {/* Image 2 - Tall Vertical: Home bar */}
            <div className="lg:col-span-1 lg:row-span-2 saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale delay-100 shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500">
              <img
                alt="Custom home bar with bar stools"
                className="w-full h-full object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                src="/Screenshot%202026-06-17%20004736.png"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              <div className="absolute bottom-8 left-8 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <span className="bg-[var(--color-secondary)] text-white font-headline px-4 py-2 uppercase font-black text-xs block w-max mb-2 shadow-lg">Dark Pine</span>
                <h4 className="text-white font-headline text-3xl font-black uppercase drop-shadow-xl">The Home Bar</h4>
              </div>
            </div>

            {/* Images 3 & 4 Stacked */}
            <div className="lg:col-span-1 grid grid-rows-2 gap-6 lg:row-span-2">
                <div className="saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale delay-200 shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500 h-full">
                  <img
                    alt="Custom TV entertainment unit"
                    className="w-full h-full object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    src="/Screenshot%202026-06-17%20004607.png"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                  <div className="absolute bottom-8 left-8 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <h4 className="text-white font-headline text-2xl font-black uppercase drop-shadow-xl">Entertainment Unit</h4>
                  </div>
                </div>

                <div className="saw-cut relative group overflow-hidden bg-[var(--color-surface-container-highest)] reveal-scale delay-300 shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] hover:z-20 transition-all duration-500 h-full">
                  <img
                    alt="Steel and wood console unit"
                    className="w-full h-full object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    src="/Screenshot%202026-06-17%20004841.png"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                  <div className="absolute bottom-8 left-8 z-10 pointer-events-none transform translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <h4 className="text-white font-headline text-2xl font-black uppercase drop-shadow-xl">Steel Console</h4>
                  </div>
                </div>
            </div>

          </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* Visual Log (Instagram) */}
      <section className="bg-[var(--color-surface)] py-24 md:py-32 border-y border-[var(--color-surface-variant)] relative z-10" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[100rem] mx-auto flex flex-col md:flex-row gap-16 items-center">
           <div className="w-full md:w-1/3 flex flex-col items-start px-2">
              <h3 className="font-headline text-6xl md:text-7xl font-black uppercase text-[var(--color-primary-container)] mb-8 leading-none reveal-left drop-shadow-lg">
                The<br/>Visual Log
              </h3>
              <p className="font-body text-xl font-bold text-[var(--color-on-surface-variant)] max-w-sm mb-12 reveal-left delay-100">
                FROM RAW OFF-CUTS TO FINISHED ARCHITECTURE. DOCUMENTING THE JOURNEY IN REAL-TIME.
              </p>
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="text-[var(--color-secondary)] font-headline font-black text-xl md:text-2xl uppercase underline decoration-4 underline-offset-8 hover:text-[var(--color-primary-container)] transition-all reveal-left delay-200 flex items-center group">
                @uniquewoodworxsa
              </a>
           </div>

           <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-4 gap-4">
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="md:col-span-4 bg-[var(--color-surface-container-high)] w-full h-[300px] border-4 border-[var(--color-primary-container)] relative overflow-hidden group cursor-pointer block reveal-scale delay-100 hover:z-20">
                <img src="/Screenshot%202026-06-17%20004525.png" className="w-full h-full object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" alt="Barn sliding door installation"/>
              </a>
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="md:col-span-2 bg-[var(--color-surface-container-high)] w-full aspect-square border-4 border-[var(--color-primary-container)] relative overflow-hidden group cursor-pointer block hidden sm:block reveal-scale delay-200 hover:z-20">
                <img src="/Screenshot%202026-06-17%20004923.png" className="w-full h-full object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" alt="Hallway renovation with wooden floors and wardrobes"/>
              </a>
              <a href="https://www.instagram.com/uniquewoodworxsa/" target="_blank" rel="noreferrer" className="md:col-span-2 bg-[var(--color-surface-container-high)] w-full aspect-square border-4 border-[var(--color-primary-container)] relative overflow-hidden group cursor-pointer block hidden lg:block reveal-scale delay-300 hover:z-20">
                <img src="/Screenshot%202026-06-17%20005036.png" className="w-full h-full object-cover [@media(hover:hover)]:grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" alt="Custom kitchen wall cabinets"/>
              </a>
           </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* Google Rating Strip */}
      <section className="bg-[#1B224B] py-24 md:py-32 border-y border-[var(--color-outline-variant)] relative z-10 w-full">
        <div className="w-full flex flex-col items-center justify-center text-center">
          <h3 className="font-headline text-5xl md:text-6xl lg:text-7xl font-black uppercase text-white mb-8 leading-none drop-shadow-2xl reveal-up">
            What our<br/>customers say
          </h3>
          <div className="flex items-center justify-center gap-2 mb-4 reveal-scale delay-100 transition-all hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(252,113,39,0.8)] cursor-pointer">
            <span className="text-[var(--color-secondary)] text-5xl tracking-wider">★★★★★</span>
          </div>
          <p className="font-headline font-black text-[var(--color-secondary)] uppercase text-base tracking-widest reveal-up delay-100 mb-12">
            5.0 Google Rating
          </p>
          <a href="https://www.google.com/maps/place/Unique+Woodworx+%26+Projects/@-33.8295575,18.7236199,15.75z/data=!4m6!3m5!1s0x42723b796a7574e9:0x1b0564fcad2f9571!8m2!3d-33.8229769!4d18.7252748!16s%2Fg%2F11sg7__3ky" target="_blank" rel="noreferrer" className="inline-block border-2 border-white text-white px-12 py-6 font-headline font-black uppercase tracking-widest text-sm hover:bg-white hover:text-[#1B224B] hover:shadow-[0_10px_30px_rgba(255,255,255,0.3)] hover:-translate-y-1 transition-all reveal-up delay-200">
            Read All Reviews on Google
          </a>
        </div>
      </section>

      {/* SPACER */}
      <div className="w-full h-[6vh] md:h-[8vh] bg-[var(--color-surface)] border-b border-transparent clear-both"></div>

      {/* Contact */}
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
            <div className="mb-2 reveal-left delay-200">
              <p className="font-headline font-black uppercase tracking-widest text-sm text-[var(--color-secondary)] mb-1">Miquel De Souza — Owner &amp; Carpenter</p>
              <a href="mailto:info@uniquewoodworx.co.za" className="font-headline font-black uppercase tracking-widest text-2xl lg:text-4xl text-[var(--color-primary-container)] hover:text-white hover:bg-[var(--color-secondary)] px-4 py-2 -ml-4 transition-all break-all block w-max mt-2 hover:shadow-[0_15px_30px_rgba(252,113,39,0.3)] hover:-translate-y-1">
                info@uniquewoodworx.co.za
              </a>
            </div>
            <div className="mb-4 reveal-left delay-300">
              <a href="tel:+27639206760" className="font-headline font-black uppercase tracking-widest text-xl lg:text-2xl text-[var(--color-on-surface-variant)] hover:text-[var(--color-secondary)] px-4 py-2 -ml-4 transition-all block w-max">
                063 920 6760
              </a>
            </div>
            <div className="mb-12 reveal-left delay-300">
              <p className="font-headline font-black uppercase tracking-widest text-sm text-[var(--color-on-surface-variant)] px-4 -ml-4">
                53 Kiewiet Street, Joostenberg Vlakte, Kraaifontein
              </p>
            </div>
            <div className="font-script text-5xl text-[var(--color-secondary)] reveal-left delay-400 drop-shadow-md">
              Crafted in Cape Town.
            </div>
          </div>

          <div className="w-full lg:w-1/2 bg-[var(--color-surface)] p-12 md:p-16 relative reveal-right delay-200 shadow-[16px_16px_0px_var(--color-primary-container)] border-[6px] border-[var(--color-primary-container)] transition-all duration-300">
            <div className="absolute top-0 right-0 p-8 lg:p-12 opacity-10 pointer-events-none transform -scale-x-100">
              <span className="font-headline font-black text-7xl lg:text-[10rem] text-[var(--color-primary-container)] leading-none">∡</span>
            </div>
            <h3 className="font-headline font-black text-[var(--color-primary-container)] text-3xl md:text-4xl uppercase tracking-widest mb-10 relative z-10">Start a Project</h3>
            <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                 <input type="text" placeholder="YOUR NAME" className="w-full bg-[var(--color-surface)] border-[4px] border-[var(--color-primary-container)] p-5 text-[var(--color-primary-container)] font-headline uppercase tracking-widest font-black placeholder-[var(--color-outline)] focus:outline-none focus:shadow-[6px_6px_0px_var(--color-secondary)] transition-all text-sm rounded-none hover:border-[var(--color-primary-container)]" required />
              </div>
              <div className="relative">
                 <input type="email" placeholder="YOUR EMAIL ADDRESS" className="w-full bg-[var(--color-surface)] border-[4px] border-[var(--color-primary-container)] p-5 text-[var(--color-primary-container)] font-headline uppercase tracking-widest font-black placeholder-[var(--color-outline)] focus:outline-none focus:shadow-[6px_6px_0px_var(--color-secondary)] transition-all text-sm rounded-none hover:border-[var(--color-primary-container)]" required />
              </div>
              <div className="relative">
                 <textarea placeholder="TELL US ABOUT YOUR PROJECT" rows={5} className="w-full bg-[var(--color-surface)] border-[4px] border-[var(--color-primary-container)] p-5 text-[var(--color-primary-container)] font-headline uppercase tracking-widest font-black placeholder-[var(--color-outline)] focus:outline-none focus:shadow-[6px_6px_0px_var(--color-secondary)] transition-all text-sm resize-none rounded-none hover:border-[var(--color-primary-container)]" required></textarea>
              </div>
              <button type="submit" className="mt-8 w-full bg-[var(--color-primary-container)] text-white px-8 py-6 font-headline font-black uppercase tracking-widest text-xl shadow-[8px_8px_0px_var(--color-secondary)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0px_var(--color-secondary)] transition-all cursor-pointer border-none">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--color-surface-container-high)] py-24 w-full border-t flex flex-col justify-center border-[var(--color-surface-variant)]" style={{ paddingLeft: 'clamp(2rem, 5vw, 8rem)', paddingRight: 'clamp(2rem, 5vw, 8rem)' }}>
        <div className="max-w-[100rem] mx-auto flex flex-col md:flex-row justify-between items-center w-full gap-12">
          <div className="font-body font-bold text-sm uppercase tracking-widest text-[var(--color-primary-container)] text-center md:text-left reveal-up">
            © 2025 UNIQUE WOODWORX. BUILT BY HAND.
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
