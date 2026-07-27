"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "../components/LanguageToggle";

export default function ProgramsPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Programs | Lumina Academy";
  }, []);

  useEffect(() => {

    // Subtle mouse parallax for hero elements
    const handler = (e) => {
      const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
      document.querySelectorAll(".glass-card").forEach((card) => {
        card.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    };
    document.addEventListener("mousemove", handler);
    return () => document.removeEventListener("mousemove", handler);
  }, []);

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <div className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="font-display-lg text-display-lg font-bold text-primary flex items-center gap-2">
      <span className="material-symbols-outlined text-4xl" data-icon="auto_awesome" style={{fontVariationSettings: "'FILL' 1"}}>auto_awesome</span>
                      Lumina Academy
                  </div>
      <nav className="hidden md:flex items-center gap-8 h-full">
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-2 py-1 rounded ease-out duration-300 active:scale-95" href="/">{t.home}</Link>
      <Link className="font-body-md text-body-md text-primary border-b-2 border-primary pb-1 transition-colors hover:scale-105 hover:bg-white/5 px-2 ease-out duration-300 active:scale-95" href="/programs">{t.programs}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-2 py-1 rounded ease-out duration-300 active:scale-95" href="/book-seat">{t.booking}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-2 py-1 rounded ease-out duration-300 active:scale-95" href="/video-library">{t.videos}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-2 py-1 rounded ease-out duration-300 active:scale-95" href="/gallery">{t.gallery}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-2 py-1 rounded ease-out duration-300 active:scale-95" href="/blog">{t.blog}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-2 py-1 rounded ease-out duration-300 active:scale-95" href="/contact">{t.contact}</Link>
      </nav>
      <div className="flex items-center gap-6">
      <LanguageToggle className="text-on-surface-variant font-body-md hover:text-primary transition-colors" />
      <Link href="/login"><button className="bg-primary-container text-on-primary-container px-8 py-3 rounded-full font-bold hover:scale-105 transition-all duration-300 active:scale-95 shadow-lg shadow-primary-container/20">{t.login}</button></Link>
      </div>
      </div>
      </header>
      <main className="min-h-screen hero-gradient">

      <section className="max-w-container-max mx-auto px-margin-desktop py-16">
      <div className="max-w-3xl">
      <h1 className="font-display-lg text-display-lg font-bold text-on-background mb-4">Elevate Your Visual Voice.</h1>
      <p className="text-on-surface-variant text-body-lg font-body-lg">Master the art of cinematography, motion design, and creative storytelling with courses led by world-class industry professionals.</p>
      </div>
      </section>

      <section className="max-w-container-max mx-auto px-margin-desktop mb-12">
      <div className="glass-card p-4 rounded-2xl flex flex-wrap items-center gap-6 shadow-xl">
      <div className="flex-1 min-w-[300px] relative">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" data-icon="search">search</span>
      <input className="w-full bg-surface-container-low border-transparent focus:border-primary border rounded-xl py-3 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-0 transition-all outline-none" placeholder="Search for courses, techniques, or creators..." type="text"/>
      </div>
      <div className="h-10 w-px bg-white/10 hidden md:block"></div>
      <div className="flex items-center gap-4">
      <div className="relative group">
      <select className="bg-surface-container-low border-transparent text-on-surface rounded-xl py-3 px-4 pr-10 focus:ring-0 cursor-pointer appearance-none min-w-[160px] border focus:border-primary transition-all">
      <option>Course Type</option>
      <option>Cinematography</option>
      <option>Motion Design</option>
      <option>VFX &amp; 3D</option>
      <option>Post-Production</option>
      </select>
      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant" data-icon="expand_more">expand_more</span>
      </div>
      <div className="relative group">
      <select className="bg-surface-container-low border-transparent text-on-surface rounded-xl py-3 px-4 pr-10 focus:ring-0 cursor-pointer appearance-none min-w-[140px] border focus:border-primary transition-all">
      <option>All Levels</option>
      <option>Beginner</option>
      <option>Intermediate</option>
      <option>Professional</option>
      </select>
      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant" data-icon="expand_more">expand_more</span>
      </div>
      <button className="flex items-center gap-2 bg-surface-container-high hover:bg-surface-container-highest text-on-surface px-6 py-3 rounded-xl font-semibold transition-all">
      <span className="material-symbols-outlined" data-icon="filter_list">filter_list</span>
                              More Filters
                          </button>
      </div>
      </div>
      </section>

      <section className="max-w-container-max mx-auto px-margin-desktop mb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">

      <div className="glass-card rounded-2xl overflow-hidden inner-glow transition-all duration-300 group cursor-pointer">
      <div className="relative h-64 overflow-hidden">
      <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="A cinematic cinematic wide shot of a high-end film production set, featuring a professional cinema camera on a gimbal with glowing purple atmospheric lighting. The background is a dark, professional studio environment with soft rim lighting that reflects the Lumina Academy premium aesthetic. High-tech equipment is blurred in the shallow depth of field, creating a sense of professional immersion and technical artistry." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAB4BFQWD-KbNY-m5d6W6R9UzqG9DEHdViDksVBPBUizVUkMoYEwATZTJIr752KuKZGK9fK_dd8Xa-klWy6vB25mYzPolNbGnjJPQVPczkS0Bsv3JYfxF17SYpgEl2zyvrxq1T5oKiUkcHzngqJu39MSWwwXELTKV2wqM8mzAwBWjEKUrFq36kvGLXe3cjypVSAWeWgJww3Cykb152W9owV5pDVzSuYdmY3OZHLA90fi4nnp9S6071jsda4sPdtQQ8_MZTqY3M1dC4')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      <div className="absolute top-4 right-4 bg-primary-container/80 backdrop-blur-md px-3 py-1 rounded-full text-on-primary-container text-label-sm font-label-sm">
                                  Intermediate
                              </div>
      </div>
      <div className="p-6">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Cinematography Masterclass</h3>
      <p className="text-on-surface-variant text-body-md line-clamp-2 mb-6">Learn advanced lighting setups and visual composition used in blockbuster features and high-end commercials.</p>
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
      <div className="flex items-center gap-1 text-primary">
      <span className="material-symbols-outlined text-sm" data-icon="group">group</span>
      <span className="text-label-sm font-label-sm">12/20 Seats</span>
      </div>
      <div className="text-tertiary font-bold text-headline-md">$299</div>
      </div>
      <button className="bg-white/10 hover:bg-primary-container hover:text-white transition-all p-3 rounded-full">
      <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
      </button>
      </div>
      </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden inner-glow transition-all duration-300 group cursor-pointer">
      <div className="relative h-64 overflow-hidden">
      <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="A sophisticated motion design workstation setup with dual monitors showing complex abstract 3D geometric shapes glowing in neon purple and cyan. The environment is a clean, dark workspace with sleek peripheral devices and minimalist furniture. The lighting is low-key, emphasizing the vibrant colors on the screens and creating a high-energy creative atmosphere that embodies technical precision and modern digital art." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBndbhqomy3MMAbc1uL5QoivFb-VmNV3ze3PgE4ZgzWopFCDlzi4ZXrXJzkYzox3xMnPEcHJS_ZYleMiEdhU7w5YqL5iHdX1zPsVQBh2g_QGNtieeNYqPbUrSTDz9dCLQB9wmJa6fSyXk62N1Esim5A5_ZhjQM81BgnT6EYgmYPOjrOyLG7j3qKxFa2pCW0pj06579HvKLFfbDnMeNCHGo8JDGgN2uYhJB2YWSh04yTEXRRXqxVAvCf7_a-ooUcOQIIMk8bLOd5Ptc')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      <div className="absolute top-4 right-4 bg-surface-container-highest/80 backdrop-blur-md px-3 py-1 rounded-full text-on-surface text-label-sm font-label-sm">
                                  Beginner
                              </div>
      </div>
      <div className="p-6">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-2">After Effects Essentials</h3>
      <p className="text-on-surface-variant text-body-md line-clamp-2 mb-6">The definitive guide for those looking to start their journey in professional motion graphics and visual effects.</p>
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
      <div className="flex items-center gap-1 text-primary">
      <span className="material-symbols-outlined text-sm" data-icon="group">group</span>
      <span className="text-label-sm font-label-sm">5/15 Seats</span>
      </div>
      <div className="text-tertiary font-bold text-headline-md">$199</div>
      </div>
      <button className="bg-white/10 hover:bg-primary-container hover:text-white transition-all p-3 rounded-full">
      <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
      </button>
      </div>
      </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden inner-glow transition-all duration-300 group cursor-pointer">
      <div className="relative h-64 overflow-hidden">
      <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="A detailed macro view of a high-end video editing suite, showing a professional color grading panel with glowing knobs and sliders. In the background, a large monitor displays a cinematic landscape scene with a vibrant orange sunset. The room is softly lit with warm amber and cool purple accent lights, reflecting a premium post-production environment. The style is ultra-modern and technically focused, highlighting professional-grade tools." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCOzMtc5i4OXdb8jy2vy74x5TdcKfMF9bDgEebjvxK6guG1vcQg3_21hFm5QDpOfEURfstjmC-QNz2pR0GVAz3bbs6RATS4bHiipiAfxV-msmbTZkLvEk5KQLQUCuHULp7GXBsQeKx4wszXT4fu2OLza0BB7xhJdea6LS_p1l604QoVt6lS91fkrgOloIXqe9YYcsYB-GkvKqmC30ZxUtFNsYpXj6iTiUFnSJnGd1Gl4LQSnpaNrFzSiiIrmi39IineSsdRBs3IRx4')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      <div className="absolute top-4 right-4 bg-primary-container/80 backdrop-blur-md px-3 py-1 rounded-full text-on-primary-container text-label-sm font-label-sm">
                                  Professional
                              </div>
      </div>
      <div className="p-6">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Color Grading Studio</h3>
      <p className="text-on-surface-variant text-body-md line-clamp-2 mb-6">Deep dive into DaVinci Resolve and color theory to give your projects a professional, high-budget cinematic finish.</p>
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
      <div className="flex items-center gap-1 text-primary">
      <span className="material-symbols-outlined text-sm" data-icon="group">group</span>
      <span className="text-label-sm font-label-sm">Full</span>
      </div>
      <div className="text-tertiary font-bold text-headline-md">$450</div>
      </div>
      <button className="bg-white/10 hover:bg-primary-container hover:text-white transition-all p-3 rounded-full">
      <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
      </button>
      </div>
      </div>
      </div>
      </div>
      <div className="mt-16 flex justify-center">
      <button className="flex items-center gap-2 text-primary font-bold border border-primary/30 hover:bg-primary/5 px-10 py-4 rounded-full transition-all">
                          View All 24 Programs
                          <span className="material-symbols-outlined" data-icon="keyboard_arrow_down">keyboard_arrow_down</span>
      </button>
      </div>
      </section>

      <section className="max-w-container-max mx-auto px-margin-desktop mb-24">
      <div className="glass-card rounded-[40px] p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">

      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/10 blur-[100px] rounded-full"></div>
      <div className="absolute -left-20 -top-20 w-80 h-80 bg-secondary/10 blur-[100px] rounded-full"></div>
      <div className="md:w-1/2 relative z-10">
      <span className="text-primary font-bold tracking-widest uppercase text-label-sm mb-4 block">Student Guidance</span>
      <h2 className="font-display-lg text-display-lg font-bold text-on-background mb-6">Not sure where to start?</h2>
      <p className="text-on-surface-variant text-body-lg mb-8">Our expert advisors are here to help you map out your creative journey. Whether you're a beginner or a pro looking to switch fields, we'll find the perfect program for your goals.</p>
      <div className="flex flex-wrap gap-6">
      <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center">
      <span className="material-symbols-outlined text-primary" data-icon="support_agent">support_agent</span>
      </div>
      <div>
      <p className="text-on-surface font-bold">1-on-1 Consulting</p>
      <p className="text-on-surface-variant text-sm">Free 15min discovery call</p>
      </div>
      </div>
      <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center">
      <span className="material-symbols-outlined text-primary" data-icon="school">school</span>
      </div>
      <div>
      <p className="text-on-surface font-bold">Curated Paths</p>
      <p className="text-on-surface-variant text-sm">Tailored learning roadmaps</p>
      </div>
      </div>
      </div>
      </div>
      <div className="md:w-1/2 flex justify-center md:justify-end relative z-10 w-full">
      <div className="bg-surface-container rounded-3xl p-8 border border-white/5 shadow-2xl w-full max-w-md">
      <div className="flex items-center gap-4 mb-8">
      <div className="w-14 h-14 rounded-full bg-primary-container overflow-hidden">
      <img className="w-full h-full object-cover" data-alt="Close-up portrait of a friendly, professional female academic advisor with a warm smile. She is wearing modern, stylish glasses and professional attire in a softly lit, high-end office environment with blurred cinematography posters and cameras in the background. The lighting is soft and flattering, emphasizing her approachable and knowledgeable demeanor, consistent with the Lumina Academy premium aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyayzSOPGSo7ipu-KtrwxHV0Bi7HRrHSle7KmTjTOkEFvqnsKzFTw9Tky-XO58De8VLa-deLxNac_4TfucD1prwUUQLqHzczn54Xd6HQb_CfUaP2N5-pgtR_ofQRQQ9ndBuSgdq6Von9DtQ79NU0DYgeF1I8pFwKPVuZW7Ys9M4hs5N2-qirVEpw66wweCD6ue952if1spo-FreMFQvoXoNE4WA7J5zp6dmxkm3qN9KsEu4VU_up7ZxcFeHifyCu7dt0dzrQ35zgI"/>
      </div>
      <div>
      <h4 className="font-bold text-on-surface">Book a Session</h4>
      <p className="text-on-surface-variant text-sm">Next available: Today, 4:00 PM</p>
      </div>
      </div>
      <button className="w-full bg-primary-container text-on-primary-container py-4 rounded-xl font-bold text-body-md hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary-container/20 mb-4">
                                  Schedule Free Call
                              </button>
      <p className="text-center text-on-surface-variant text-xs">No obligation. Just pure creative guidance.</p>
      </div>
      </div>
      </div>
      </section>
      </main>

      <footer className="w-full py-20 bg-surface-container-lowest border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">

      <div className="flex flex-col gap-6">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">
                          Lumina Academy
                      </div>
      <p className="text-on-surface-variant text-body-md">
                          Empowering the next generation of visual storytellers through expert-led education and technical mastery.
                      </p>
      <div className="flex gap-4">
      <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined" data-icon="public">public</span>
      </a>
      <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined" data-icon="movie">movie</span>
      </a>
      <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined" data-icon="camera">camera</span>
      </a>
      </div>
      </div>

      <div className="flex flex-col gap-4">
      <h5 className="text-on-surface font-bold font-body-md">{t.quickLinks}</h5>
      <nav className="flex flex-col gap-2">
      <Link className="text-on-surface-variant hover:text-primary transition-colors" href="/programs">{t.allPrograms}</Link>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Online Workshop</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Scholarships</a>
      <Link className="text-on-surface-variant hover:text-primary transition-colors" href="/gallery">{t.studentGallery}</Link>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Corporate Training</a>
      </nav>
      </div>

      <div className="flex flex-col gap-4">
      <h5 className="text-on-surface font-bold font-body-md">{t.legal}</h5>
      <nav className="flex flex-col gap-2">
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Refund Policy</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Cookie Settings</a>
      </nav>
      </div>

      <div className="flex flex-col gap-4">
      <h5 className="text-on-surface font-bold font-body-md">{t.newsletter}</h5>
      <p className="text-on-surface-variant text-sm">Join 50,000+ creators and get weekly industry insights.</p>
      <form className="flex flex-col gap-3">
      <input className="bg-surface-container border-transparent focus:border-primary text-on-surface rounded-xl py-3 px-4 outline-none" placeholder="Your email address" type="email"/>
      <button className="bg-primary text-on-primary font-bold py-3 rounded-xl hover:opacity-90 transition-opacity">Subscribe</button>
      </form>
      </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-on-surface-variant text-sm">© 2024 Lumina Academy. All rights reserved.</p>
      <div className="flex gap-8">
      <a className="text-on-surface-variant text-sm hover:text-primary" href="#">Status</a>
      <a className="text-on-surface-variant text-sm hover:text-primary" href="#">Support</a>
      <a className="text-on-surface-variant text-sm hover:text-primary" href="#">Careers</a>
      </div>
      </div>
      </footer>
    </>
  );
}
