"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "../components/LanguageToggle";

export default function NotificationsPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Notifications | Lumina Academy";
  }, []);

  useEffect(() => {

    // Filter button toggle
    const filterButtons = document.querySelectorAll(".scroll-hide button");
    const onFilterClick = (btn) => () => {
      filterButtons.forEach((b) => {
        b.classList.remove("bg-primary", "text-on-primary");
        b.classList.add("bg-surface-container-high", "text-on-surface-variant");
      });
      btn.classList.add("bg-primary", "text-on-primary");
      btn.classList.remove("bg-surface-container-high", "text-on-surface-variant");
    };
    const filterHandlers = [];
    filterButtons.forEach((btn) => {
      const h = onFilterClick(btn);
      btn.addEventListener("click", h);
      filterHandlers.push([btn, h]);
    });

    // Dismiss notification cards
    const dismissHandlers = [];
    document.querySelectorAll("button").forEach((btn) => {
      if (btn.innerText.trim() === "Dismiss") {
        const h = (e) => {
          const card = e.target.closest(".glass-card");
          if (!card) return;
          card.style.opacity = "0";
          card.style.transform = "translateX(20px)";
          setTimeout(() => card.remove(), 300);
        };
        btn.addEventListener("click", h);
        dismissHandlers.push([btn, h]);
      }
    });

    return () => {
      filterHandlers.forEach(([btn, h]) => btn.removeEventListener("click", h));
      dismissHandlers.forEach(([btn, h]) => btn.removeEventListener("click", h));
    };
  }, []);

  return (
    <>
      <nav className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <div className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="font-display-lg text-display-lg font-bold text-primary tracking-tight">Lumina Academy</div>
      <div className="hidden md:flex items-center space-x-8">
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 transition-all duration-300" href="/">{t.home}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 transition-all duration-300" href="/programs">{t.programs}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 transition-all duration-300" href="/book-seat">{t.booking}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 transition-all duration-300" href="/video-library">{t.videos}</Link>
      <Link className="text-primary border-b-2 border-primary pb-1 font-body-md text-body-md" href="/notifications">{t.notifications}</Link>
      </div>
      <div className="flex items-center space-x-6">
      <LanguageToggle className="text-on-surface-variant font-label-sm text-label-sm" />
      <button className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all duration-300 ease-out">
                          Login
                      </button>
      </div>
      </div>
      </nav>
      <main className="relative min-h-screen pt-12 pb-24">

      <div className="fixed inset-0 pointer-events-none">

      </div>
      <div className="relative max-w-4xl mx-auto px-margin-mobile md:px-0">

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
      <div>
      <h1 className="font-display-lg text-display-lg font-bold text-on-background mb-2">{t.notifications}</h1>
      <p className="text-on-surface-variant font-body-md text-body-md">Stay updated with your creative journey.</p>
      </div>
      <div className="flex items-center gap-4">
      <button className="text-primary hover:text-primary-container transition-colors font-label-sm text-label-sm flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5">
      <span className="material-symbols-outlined text-[18px]">done_all</span>
                              Mark all as read
                          </button>
      </div>
      </div>

      <div className="mb-8 space-y-6">
      <div className="relative group">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">search</span>
      <input className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/50 transition-all font-body-md" placeholder="Search notifications..." type="text"/>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto scroll-hide pb-2">
      <button className="px-6 py-2 rounded-full bg-primary text-on-primary font-bold transition-all shrink-0">All</button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all shrink-0">Courses</button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all shrink-0">Events</button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all shrink-0">Alerts</button>
      </div>
      </div>

      <div className="space-y-4">

      <div className="glass-card rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start">
      <div className="relative">
      <div className="w-14 h-14 rounded-2xl bg-tertiary-container flex items-center justify-center text-on-tertiary-container shadow-lg">
      <span className="material-symbols-outlined text-[28px]" style={{fontVariationSettings: "'FILL' 1"}}>event</span>
      </div>
      <div className="notification-dot absolute -top-1 -right-1"></div>
      </div>
      <div className="flex-1 space-y-2">
      <div className="flex justify-between items-start">
      <h3 className="font-headline-md text-headline-md text-on-surface">Upcoming Masterclass: Cinematic Lighting</h3>
      <span className="text-outline font-label-sm text-label-sm">2 hours ago</span>
      </div>
      <p className="text-on-surface-variant font-body-md text-body-md leading-relaxed">
                                  Join industry expert Alex Rivers for a deep dive into high-end lighting setups for digital content. Early bird registration ends tomorrow.
                              </p>
      <div className="flex flex-wrap gap-3 pt-2">
      <button className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold text-label-sm hover:scale-105 active:scale-95 transition-all">Register</button>
      <button className="bg-white/5 hover:bg-white/10 text-on-surface-variant px-5 py-2 rounded-lg font-bold text-label-sm transition-all">Dismiss</button>
      </div>
      </div>
      </div>

      <div className="glass-card rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start">
      <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center text-on-primary-container shadow-lg">
      <span className="material-symbols-outlined text-[28px]">play_circle</span>
      </div>
      <div className="flex-1 space-y-2">
      <div className="flex justify-between items-start">
      <h3 className="font-headline-md text-headline-md text-on-surface">New Lesson Added</h3>
      <span className="text-outline font-label-sm text-label-sm">5 hours ago</span>
      </div>
      <p className="text-on-surface-variant font-body-md text-body-md">
                                  Section 4: "Color Grading in DaVinci Resolve" is now available in your "Advanced Video Editing" course.
                              </p>
      <div className="flex flex-wrap gap-3 pt-2">
      <button className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold text-label-sm hover:scale-105 transition-all">Resume Learning</button>
      <button className="bg-white/5 hover:bg-white/10 text-on-surface-variant px-5 py-2 rounded-lg font-bold text-label-sm transition-all">Dismiss</button>
      </div>
      </div>
      </div>

      <div className="glass-card rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start border-l-4 border-l-error">
      <div className="w-14 h-14 rounded-2xl bg-error-container flex items-center justify-center text-on-error-container shadow-lg">
      <span className="material-symbols-outlined text-[28px]" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
      </div>
      <div className="flex-1 space-y-2">
      <div className="flex justify-between items-start">
      <h3 className="font-headline-md text-headline-md text-on-surface">Subscription Renewal Failed</h3>
      <span className="text-outline font-label-sm text-label-sm">Yesterday</span>
      </div>
      <p className="text-on-surface-variant font-body-md text-body-md">
                                  We were unable to process your monthly subscription payment. Update your payment method to avoid losing access to premium content.
                              </p>
      <div className="flex flex-wrap gap-3 pt-2">
      <button className="bg-error text-on-error px-5 py-2 rounded-lg font-bold text-label-sm hover:scale-105 transition-all">Update Payment</button>
      <button className="bg-white/5 hover:bg-white/10 text-on-surface-variant px-5 py-2 rounded-lg font-bold text-label-sm transition-all">Dismiss</button>
      </div>
      </div>
      </div>

      <div className="glass-card rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start">
      <div className="w-14 h-14 rounded-2xl bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-lg">
      <span className="material-symbols-outlined text-[28px]">workspace_premium</span>
      </div>
      <div className="flex-1 space-y-2">
      <div className="flex justify-between items-start">
      <h3 className="font-headline-md text-headline-md text-on-surface">Certificate Earned!</h3>
      <span className="text-outline font-label-sm text-label-sm">2 days ago</span>
      </div>
      <p className="text-on-surface-variant font-body-md text-body-md">
                                  Congratulations! You've successfully completed the "Foundations of Visual Storytelling" course.
                              </p>
      <div className="flex flex-wrap gap-3 pt-2">
      <button className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold text-label-sm hover:scale-105 transition-all">View Certificate</button>
      <button className="bg-white/5 hover:bg-white/10 text-on-surface-variant px-5 py-2 rounded-lg font-bold text-label-sm transition-all">Dismiss</button>
      </div>
      </div>
      </div>
      </div>

      <div className="mt-12 text-center">
      <button className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label-sm text-label-sm bg-surface-container-low px-8 py-3 rounded-xl hover:bg-surface-container-high">
                          Load earlier notifications
                          <span className="material-symbols-outlined">expand_more</span>
      </button>
      </div>
      </div>
      </main>

      <footer className="w-full py-20 bg-surface-container-lowest border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">
      <div className="space-y-6">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Lumina Academy</div>
      <p className="text-on-surface-variant font-body-md text-body-md max-w-xs">Empowering the next generation of digital storytellers through cinematic excellence.</p>
      </div>
      <div className="space-y-4">
      <h4 className="text-primary font-bold font-body-md text-body-md">{t.quickLinks}</h4>
      <ul className="space-y-2">
      <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Our Curriculum</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Success Stories</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Pricing Plans</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">FAQs</a></li>
      </ul>
      </div>
      <div className="space-y-4">
      <h4 className="text-primary font-bold font-body-md text-body-md">{t.newsletter}</h4>
      <div className="relative">
      <input className="w-full bg-surface-container px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-primary/50 text-on-surface" placeholder="Email address" type="email"/>
      <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-on-primary p-1.5 rounded-md hover:scale-110 transition-transform">
      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
      </button>
      </div>
      </div>
      <div className="space-y-4">
      <h4 className="text-primary font-bold font-body-md text-body-md">Social Media</h4>
      <div className="flex gap-4">
      <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-all" href="#">
      <span className="material-symbols-outlined">public</span>
      </a>
      <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-all" href="#">
      <span className="material-symbols-outlined">video_library</span>
      </a>
      <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-all" href="#">
      <span className="material-symbols-outlined">alternate_email</span>
      </a>
      </div>
      </div>
      </div>
      <div className="mt-20 text-center text-outline font-label-sm text-label-sm">
                  © 2024 Lumina Academy. All rights reserved.
              </div>
      </footer>
    </>
  );
}
