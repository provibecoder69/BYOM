"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "../components/LanguageToggle";

export default function BookYourSeatPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Book Your Seat | Lumina Academy";
  }, []);

  useEffect(() => {

    // Seat selection toggle
    const seats = document.querySelectorAll(".seat-available");
    const handlers = [];
    seats.forEach((seat) => {
      const h = function () {
        this.classList.toggle("seat-available");
        this.classList.toggle("seat-selected");
        this.classList.toggle("active-glow");
      };
      seat.addEventListener("click", h);
      handlers.push([seat, h]);
    });
    return () => handlers.forEach(([seat, h]) => seat.removeEventListener("click", h));
  }, []);

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <nav className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="font-display-lg text-display-lg font-bold text-primary">Lumina Academy</div>
      <div className="hidden md:flex items-center space-x-8">
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="/">{t.home}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="/programs">{t.programs}</Link>
      <Link className="text-primary border-b-2 border-primary pb-1 font-body-md text-body-md" href="/book-seat">{t.booking}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="/video-library">{t.videos}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="/gallery">{t.gallery}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="/blog">{t.blog}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="/contact">{t.contact}</Link>
      </div>
      <div className="flex items-center gap-6">
      <LanguageToggle className="text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider" />
      <Link href="/login"><button className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all duration-300">{t.login}</button></Link>
      </div>
      </nav>
      </header>
      <main className="max-w-container-max mx-auto px-margin-desktop py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">

      <div className="lg:col-span-8 space-y-10">

      <section className="glass-panel p-8 rounded-2xl space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-2">
      <label className="text-label-sm font-label-sm text-on-surface-variant uppercase">Studio Classroom</label>
      <select className="w-full bg-surface-container-high border-none rounded-xl text-body-md py-3 px-4 focus:ring-2 focus:ring-primary transition-all">
      <option>Main Cinematic Theater</option>
      <option>Directing Suite B</option>
      <option>Post-Production Lab</option>
      </select>
      </div>
      <div className="space-y-2">
      <label className="text-label-sm font-label-sm text-on-surface-variant uppercase">Session Date</label>
      <input className="w-full bg-surface-container-high border-none rounded-xl text-body-md py-3 px-4 focus:ring-2 focus:ring-primary" type="date" defaultValue="2024-11-20"/>
      </div>
      <div className="space-y-2">
      <label className="text-label-sm font-label-sm text-on-surface-variant uppercase">Session Time</label>
      <select className="w-full bg-surface-container-high border-none rounded-xl text-body-md py-3 px-4 focus:ring-2 focus:ring-primary transition-all">
      <option>10:00 AM - 01:00 PM</option>
      <option>02:00 PM - 05:00 PM</option>
      <option>06:00 PM - 09:00 PM</option>
      </select>
      </div>
      </div>
      </section>

      <section className="glass-panel p-10 rounded-3xl relative overflow-hidden">


      <div className="flex flex-col items-center mb-16 relative z-10">
      <div className="stage-curve w-3/4 mb-4"></div>
      <span className="text-label-sm font-label-sm text-primary/60 tracking-[0.4em] uppercase">Instructor Stage / Screen</span>
      </div>

      <div className="flex flex-col gap-4 items-center relative z-10">

      <div className="flex gap-3">
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110 active:scale-90" data-seat="A1"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110 active:scale-90" data-seat="A2"></div>
      <div className="w-20"></div> 
      <div className="w-8 h-8 rounded-t-lg seat-occupied cursor-not-allowed" data-seat="A3"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110 active:scale-90" data-seat="A4"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110 active:scale-90" data-seat="A5"></div>
      <div className="w-8 h-8 rounded-t-lg seat-occupied cursor-not-allowed" data-seat="A6"></div>
      </div>

      <div className="flex gap-3">
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="B1"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="B2"></div>
      <div className="w-20"></div> 
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="B3"></div>
      <div className="w-8 h-8 rounded-t-lg seat-selected active-glow" data-seat="B4"></div>
      <div className="w-8 h-8 rounded-t-lg seat-selected active-glow" data-seat="B5"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="B6"></div>
      </div>

      <div className="flex gap-3 mt-4">
      <div className="w-8 h-8 rounded-t-lg seat-available seat-vip cursor-pointer transition-all hover:scale-110" data-seat="C1"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available seat-vip cursor-pointer transition-all hover:scale-110" data-seat="C2"></div>
      <div className="w-20"></div> 
      <div className="w-8 h-8 rounded-t-lg seat-available seat-vip cursor-pointer transition-all hover:scale-110" data-seat="C3"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available seat-vip cursor-pointer transition-all hover:scale-110" data-seat="C4"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available seat-vip cursor-pointer transition-all hover:scale-110" data-seat="C5"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available seat-vip cursor-pointer transition-all hover:scale-110" data-seat="C6"></div>
      </div>

      <div className="flex gap-3">
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="D1"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="D2"></div>
      <div className="w-20"></div> 
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="D3"></div>
      <div className="w-8 h-8 rounded-t-lg seat-occupied cursor-not-allowed" data-seat="D4"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="D5"></div>
      <div className="w-8 h-8 rounded-t-lg seat-available cursor-pointer transition-all hover:scale-110" data-seat="D6"></div>
      </div>
      </div>

      <div className="mt-20 flex justify-center gap-10">
      <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-sm seat-available"></div>
      <span className="text-label-sm font-label-sm text-on-surface-variant">Available</span>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-sm seat-occupied"></div>
      <span className="text-label-sm font-label-sm text-on-surface-variant">Occupied</span>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-sm seat-selected"></div>
      <span className="text-label-sm font-label-sm text-on-surface-variant">Selected</span>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-sm border border-tertiary"></div>
      <span className="text-label-sm font-label-sm text-on-surface-variant">VIP Row</span>
      </div>
      </div>
      </section>
      </div>

      <div className="lg:col-span-4 sticky top-28">
      <div className="glass-panel rounded-3xl overflow-hidden flex flex-col">
      <div className="p-8 border-b border-white/5 bg-white/5">
      <h2 className="font-headline-md text-headline-md text-primary mb-1">Booking Summary</h2>
      <p className="text-on-surface-variant text-body-md">Session in Main Cinematic Theater</p>
      </div>
      <div className="p-8 space-y-8">

      <div className="space-y-4">
      <div className="flex justify-between items-center">
      <span className="text-on-surface-variant">Selected Seats</span>
      <span className="text-on-surface font-bold">B4, B5</span>
      </div>
      <div className="flex justify-between items-center">
      <span className="text-on-surface-variant">Date</span>
      <span className="text-on-surface font-bold">Nov 20, 2024</span>
      </div>
      <div className="flex justify-between items-center">
      <span className="text-on-surface-variant">Time</span>
      <span className="text-on-surface font-bold">10:00 AM Session</span>
      </div>
      </div>

      <div className="pt-6 border-t border-white/5 space-y-4">
      <div className="flex justify-between text-body-md">
      <span className="text-on-surface-variant">Student Rate (x2)</span>
      <span className="text-on-surface font-semibold">$120.00</span>
      </div>
      <div className="flex justify-between text-body-md">
      <span className="text-on-surface-variant">Service Fee</span>
      <span className="text-on-surface font-semibold">$5.50</span>
      </div>
      <div className="flex justify-between text-headline-md pt-4">
      <span className="font-bold text-on-surface">Total</span>
      <span className="font-extrabold text-primary">$125.50</span>
      </div>
      </div>

      <div className="space-y-4">
      <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary-container to-inverse-primary text-on-primary-container font-bold text-body-lg shadow-lg hover:shadow-primary-container/20 hover:scale-[1.02] active:scale-95 transition-all duration-300">
                                      Continue to Payment
                                  </button>
      <p className="text-center text-label-sm font-label-sm text-on-surface-variant px-4">
                                      Free cancellation up to 24 hours before the session. Terms apply.
                                  </p>
      </div>
      </div>

      <div className="bg-surface-container-high/50 p-6 flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
      <span className="material-symbols-outlined text-primary">support_agent</span>
      </div>
      <div>
      <p className="font-semibold text-on-surface">Need help?</p>
      <a className="text-primary hover:underline text-label-sm font-label-sm" href="#">Contact Support</a>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>

      <footer className="bg-surface-container-lowest w-full py-20 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">
      <div className="space-y-6">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Lumina Academy</div>
      <p className="text-on-surface-variant text-body-md">Empowering the next generation of visual storytellers through world-class cinema education.</p>
      </div>
      <div className="space-y-6">
      <h4 className="font-bold text-on-surface">{t.quickLinks}</h4>
      <ul className="space-y-4 text-on-surface-variant">
      <li><a className="hover:text-primary transition-colors" href="#">Courses</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Instructor Profile</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Studio Tour</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Student Work</a></li>
      </ul>
      </div>
      <div className="space-y-6">
      <h4 className="font-bold text-on-surface">{t.newsletter}</h4>
      <p className="text-on-surface-variant text-label-sm">Get cinematic tips and course updates.</p>
      <div className="flex gap-2">
      <input className="bg-surface-container border-none rounded-lg px-4 py-2 w-full" placeholder="Email" type="email"/>
      <button className="bg-primary text-on-primary-fixed px-4 py-2 rounded-lg font-bold">Join</button>
      </div>
      </div>
      <div className="space-y-6">
      <h4 className="font-bold text-on-surface">Connect</h4>
      <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-all">
      <span className="material-symbols-outlined">public</span>
      </div>
      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-all">
      <span className="material-symbols-outlined">movie</span>
      </div>
      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-all">
      <span className="material-symbols-outlined">camera</span>
      </div>
      </div>
      <p className="text-on-surface-variant text-label-sm">© 2024 Lumina Academy. All rights reserved.</p>
      </div>
      </div>
      </footer>
    </>
  );
}
