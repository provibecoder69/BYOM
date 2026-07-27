"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "./context/LanguageContext";
import LanguageToggle from "./components/LanguageToggle";

export default function HomePage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Lumina Academy | Elevate Your Craft";
  }, []);

  useEffect(() => {

    // Micro-interactions for hover effects (glass card mouse glow)
    const cards = document.querySelectorAll(".glass-card");
    const handlers = [];
    cards.forEach((card) => {
      const handler = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      };
      card.addEventListener("mousemove", handler);
      handlers.push([card, handler]);
    });
    return () => handlers.forEach(([card, handler]) => card.removeEventListener("mousemove", handler));
  }, []);

  return (
    <>
      <nav className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <div className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="font-display-lg text-display-lg font-bold text-primary">Lumina Academy</div>
      <div className="hidden md:flex items-center gap-8">
      <Link className="font-body-md text-body-md text-primary border-b-2 border-primary pb-1 ease-out duration-300" href="/">{t.home}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 ease-out duration-300" href="/programs">{t.programs}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 ease-out duration-300" href="/book-seat">{t.booking}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 ease-out duration-300" href="/video-library">{t.videos}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 ease-out duration-300" href="/blog">{t.blog}</Link>
      </div>
      <div className="flex items-center gap-4">
      <LanguageToggle className="text-on-surface-variant font-label-sm text-label-sm hidden lg:inline" />
      <Link href="/login"><button className="px-6 py-2 rounded-full bg-primary-container text-on-primary-container font-bold hover:scale-105 active:scale-95 transition-all duration-300">{t.login}</button></Link>
      </div>
      </div>
      </nav>
      <main className="min-h-screen">

      <section className="relative overflow-hidden pt-20 pb-32 hero-gradient">

      <div className="max-w-container-max mx-auto px-margin-desktop relative z-10 flex flex-col md:flex-row items-center gap-16">
      <div className="w-full md:w-1/2 text-left space-y-8">
      <div className="inline-flex items-center gap-2 px-4 py-2 glass-tag rounded-full text-primary font-label-sm text-label-sm uppercase tracking-widest">
      <span className="material-symbols-outlined text-[18px]">verified</span>
                              The Future of Cinematic Art
                          </div>
      <h1 className="font-display-lg text-display-lg md:text-[64px] leading-tight font-extrabold text-on-background tracking-tight">
                              Become a <span className="text-primary text-glow">Professional</span><br/>Content Creator
                          </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                              Master the art of storytelling, high-end cinematography, and digital distribution with industry legends. Transform your vision into a cinematic reality.
                          </p>
      <div className="flex flex-wrap gap-4 pt-4">
      <button className="px-8 py-4 rounded-full bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container font-bold text-body-md hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary-container/20">
                                  Explore All Programs
                              </button>
      <button className="px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-on-background font-bold text-body-md hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300">
                                  Watch Showreel
                              </button>
      </div>
      </div>
      <div className="w-full md:w-1/2 relative">
      <div className="relative w-full aspect-square rounded-[40px] overflow-hidden glass-card p-2 animate-float">
      <div className="w-full h-full rounded-[32px] overflow-hidden bg-surface-container relative">
      <div className="w-full h-full bg-cover bg-center" data-alt="A high-end cinematic portrait of a diverse group of professional content creators using high-end cinema cameras and audio equipment in a dark, atmospheric studio with purple and blue rim lighting. The style is modern, sharp, and premium, echoing a MasterClass aesthetic." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBpdHwNAkEx90UfPUGapNKxj9nlqKuM1v0wyF-P0B1pMHdhR5wB4utFeMp007eDEMfWYyOZi25-gy3EuJfFdQPkwxxdBAsmp07IvJq4RuP9qv4MhWUehLBgaaiSYJYYikjtL6fCHwyBHV07xcudm4sDOi5g-N0iaRVkRjSZEH8PYl98bAGvdSc2m_TCMgRPw5jHuU8K-qTEq7HNkQa8Y1pPTfdjUUFWOuo5PgY3hh5qXk-9FOpUQr0ZcXJUeuS6c4qhkB86SXlCLHc')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      <div className="absolute bottom-8 left-8 right-8">
      <div className="glass-tag p-4 rounded-2xl flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center">
      <span className="material-symbols-outlined text-on-primary-container">play_arrow</span>
      </div>
      <div>
      <div className="font-label-sm text-label-sm text-on-background">Live Tutorial</div>
      <div className="font-body-md text-body-md text-primary font-bold">4K Lighting Masterclass</div>
      </div>
      </div>
      </div>
      </div>
      </div>

      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full"></div>
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/20 blur-[80px] rounded-full"></div>
      </div>
      </div>
      </section>

      <section className="py-12 bg-surface-container-lowest">
      <div className="max-w-container-max mx-auto px-margin-desktop">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
      <div className="text-center p-8 space-y-2 border-r border-white/5 last:border-0">
      <div className="font-display-lg text-display-lg text-primary">12k+</div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Active Students</div>
      </div>
      <div className="text-center p-8 space-y-2 border-r border-white/5 last:border-0">
      <div className="font-display-lg text-display-lg text-primary">85+</div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Expert Courses</div>
      </div>
      <div className="text-center p-8 space-y-2 border-r border-white/5 last:border-0">
      <div className="font-display-lg text-display-lg text-primary">94%</div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Graduate Success</div>
      </div>
      <div className="text-center p-8 space-y-2 last:border-0">
      <div className="font-display-lg text-display-lg text-primary">15+</div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Years Experience</div>
      </div>
      </div>
      </div>
      </section>

      <section className="py-32 px-margin-desktop max-w-container-max mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
      <div className="space-y-4 max-w-2xl">
      <h2 className="font-display-lg text-display-lg font-bold text-on-background">Featured Programs</h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant">
                              Our flagship curricula are designed by industry professionals to take you from amateur to professional through project-based learning.
                          </p>
      </div>
      <button className="flex items-center gap-2 font-label-sm text-label-sm text-primary group uppercase tracking-widest">
                          View all programs 
                          <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
      </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">

      <div className="group relative aspect-[4/5] rounded-[24px] overflow-hidden glass-card hover:scale-[1.02] transition-all duration-300 cursor-pointer">
      <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="A dark, cinematic close-up of a professional camera rig on a stabilized gimbal. The scene is lit with vibrant purple and orange neons, creating a futuristic filmmaking aesthetic. Sharp details and high contrast define the professional quality of the shot." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC1tFAEmELTMz6mx-wM8ZxQwuz3X8PHLNrH1mLaNdQED2Fl2RglgiqPSGWUobGF65wu1A0vqpx7iRSgKt8TxYyzD2FyrNLHaBQoqDUZYtdFSbX51Tx--BBpHx9ed9dScByGeByQ3IMOHpBtBaPY09DdGFGaf7OYTw6JCwWXQzsfve9GDxaHuIqEKRE04-ygbV-VVNn8LFRexDCw8ZxQWijQ7vDQiT7ixs7CoX0S-h05DnevAUVyfS-l3-KHMWUAzRmlfJLh3UvLSGA')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
      <div className="absolute top-6 right-6 glass-tag px-3 py-1 rounded-full text-on-primary font-label-sm text-label-sm">Advanced</div>
      <div className="absolute bottom-0 p-8 space-y-4 w-full">
      <h3 className="font-headline-md text-headline-md font-bold text-on-background group-hover:text-primary transition-colors">Cinematic Video Production</h3>
      <p className="font-body-md text-body-md text-on-surface-variant opacity-80">Master lighting, composition, and high-end color grading techniques for cinema.</p>
      <div className="flex items-center gap-4 text-on-surface-variant font-label-sm text-label-sm">
      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span> 12 Weeks</span>
      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">play_circle</span> 48 Lessons</span>
      </div>
      </div>
      </div>

      <div className="group relative aspect-[4/5] rounded-[24px] overflow-hidden glass-card hover:scale-[1.02] transition-all duration-300 cursor-pointer">
      <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="A sleek, modern podcast studio setup featuring a professional large-diaphragm condenser microphone with a pop filter. The background is softly blurred with warm wooden textures and cool blue ambient lighting. High-end, premium tech aesthetic." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAk5U8hsgwcRbHq9488R2k-8sQ6Y1K78OWF-lWWeRvyy-XwyoR969oMWdopLB2E05cIrxRzTFShRYhofGbSt5sU52N3FOFoOaU2hbQm57lWwpLpCqKt6Wm-EIljrGPLMhr2E45zpiM83GHDot_1gRRIm4Gq029pLb4yYlMLihWw4ejTvRxC8EBlTJxPvxeIJhDNmfZe5akGYmExfCuQfxErLe0dbtKCbpsKkXfcSflxnrs4DqO0hpAdoCf0Qyj8I7loXsJrFAIsfe0')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
      <div className="absolute top-6 right-6 glass-tag px-3 py-1 rounded-full text-on-primary font-label-sm text-label-sm">Beginner</div>
      <div className="absolute bottom-0 p-8 space-y-4 w-full">
      <h3 className="font-headline-md text-headline-md font-bold text-on-background group-hover:text-primary transition-colors">Professional Podcasting</h3>
      <p className="font-body-md text-body-md text-on-surface-variant opacity-80">Build your brand, master audio engineering, and grow your audience from scratch.</p>
      <div className="flex items-center gap-4 text-on-surface-variant font-label-sm text-label-sm">
      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span> 8 Weeks</span>
      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">play_circle</span> 32 Lessons</span>
      </div>
      </div>
      </div>

      <div className="group relative aspect-[4/5] rounded-[24px] overflow-hidden glass-card hover:scale-[1.02] transition-all duration-300 cursor-pointer">
      <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="A high-speed action shot of a professional sports content creator in a dynamic pose, holding a camera with a long lens. Bright, energetic lighting with motion blur elements that suggest speed and creativity. The color palette is vibrant with deep navy and electric purple highlights." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAB7zmvWnKX2MAUEyEmyWJKkIGtjBmZ4isKtmP4dqMBy0zPeGUzTXya_N1Kyvx1aCzCPATa7AxHZ8O7C5YTgk3vy1sCI8WUEgh5kJip5FzU6SxaRdD0JUjQYQn9FSqZyRgD6rgLxCcZDx5bSVK3lba1FP967TtK3gW-NOQ0XlktlnxKOM-fugNVZRjwyZocH0ODMTXdmHFIGyj43mJjfsKOaW3YdnCav2Bx0Y8df4RUEudIS9Xtp9IB-3MDAAqpTOqiGKMbQXlsMYI')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
      <div className="absolute top-6 right-6 glass-tag px-3 py-1 rounded-full text-on-primary font-label-sm text-label-sm">Expert</div>
      <div className="absolute bottom-0 p-8 space-y-4 w-full">
      <h3 className="font-headline-md text-headline-md font-bold text-on-background group-hover:text-primary transition-colors">Digital Storytelling</h3>
      <p className="font-body-md text-body-md text-on-surface-variant opacity-80">Advanced narrative techniques and psychological hooks for viral content creation.</p>
      <div className="flex items-center gap-4 text-on-surface-variant font-label-sm text-label-sm">
      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span> 10 Weeks</span>
      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">play_circle</span> 40 Lessons</span>
      </div>
      </div>
      </div>
      </div>
      </section>

      <section className="py-32">
      <div className="max-w-container-max mx-auto px-margin-desktop">
      <div className="relative rounded-[40px] overflow-hidden p-16 text-center space-y-8 glass-card">

      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
      <h2 className="font-display-lg text-display-lg font-bold text-on-background">Ready to elevate your craft?</h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant">Join 12,000+ creators and get weekly insights on cinematic techniques and industry trends.</p>
      <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
      <input className="flex-1 bg-surface-container-high border-none rounded-2xl px-6 py-4 text-on-background focus:ring-2 focus:ring-primary transition-all" placeholder="Enter your email" type="email"/>
      <button className="px-8 py-4 rounded-2xl bg-primary text-on-primary font-bold hover:scale-105 active:scale-95 transition-all duration-300" type="submit">Join Now</button>
      </form>
      </div>
      </div>
      </div>
      </section>
      </main>

      <footer className="bg-surface-container-lowest border-t border-white/5 w-full py-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">
      <div className="space-y-6">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Lumina Academy</div>
      <p className="font-body-md text-body-md text-on-surface-variant">The premium destination for aspiring digital artists and content professionals.</p>
      <div className="flex gap-4">
      <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined">public</span>
      </a>
      <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined">smart_display</span>
      </a>
      <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined">rss_feed</span>
      </a>
      </div>
      </div>
      <div className="space-y-6">
      <h4 className="font-body-md text-body-md text-primary font-bold uppercase tracking-widest">{t.quickLinks}</h4>
      <ul className="space-y-4 font-body-md text-body-md text-on-surface-variant">
      <li><Link className="hover:text-primary transition-colors" href="/programs">{t.allPrograms}</Link></li>
      <li><Link className="hover:text-primary transition-colors" href="/gallery">{t.studentGallery}</Link></li>
      <li><Link className="hover:text-primary transition-colors" href="/programs">{t.ourMentors}</Link></li>
      <li><Link className="hover:text-primary transition-colors" href="/video-library">{t.videoTutorials}</Link></li>
      </ul>
      </div>
      <div className="space-y-6">
      <h4 className="font-body-md text-body-md text-primary font-bold uppercase tracking-widest">{t.legal}</h4>
      <ul className="space-y-4 font-body-md text-body-md text-on-surface-variant">
      <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Refund Policy</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Cookie Settings</a></li>
      </ul>
      </div>
      <div className="space-y-6">
      <h4 className="font-body-md text-body-md text-primary font-bold uppercase tracking-widest">{t.newsletter}</h4>
      <p className="font-body-md text-body-md text-on-surface-variant">Stay updated with the latest workshops.</p>
      <div className="relative">
      <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary" placeholder="Email Address" type="text"/>
      <button className="absolute right-2 top-2 p-1 text-primary">
      <span className="material-symbols-outlined">send</span>
      </button>
      </div>
      </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop mt-20 pt-8 border-t border-white/5 text-center font-body-md text-body-md text-on-surface-variant">
                  © 2024 Lumina Academy. All rights reserved.
              </div>
      </footer>
    </>
  );
}
