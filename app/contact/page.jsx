"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "../components/LanguageToggle";

export default function ContactUsPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Contact Us | Lumina Academy";
  }, []);

  useEffect(() => {

    // Open the first FAQ item by default
    const firstItem = document.querySelector(".accordion-item");
    if (firstItem) firstItem.classList.add("active");
  }, []);

  function toggleAccordion(element) {
    const item = element.closest(".accordion-item");
    if (!item) return;
    const isActive = item.classList.contains("active");
    document.querySelectorAll(".accordion-item").forEach((acc) => acc.classList.remove("active"));
    if (!isActive) item.classList.add("active");
  }

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <nav className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="font-display-lg text-display-lg font-bold text-primary">Lumina Academy</div>
      <div className="hidden md:flex items-center space-x-8">
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-300" href="/">{t.home}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-300" href="/programs">{t.programs}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-300" href="/book-seat">{t.booking}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-300" href="/video-library">{t.videos}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-300" href="/gallery">{t.gallery}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-300" href="/blog">{t.blog}</Link>
      <Link className="font-body-md text-body-md text-primary border-b-2 border-primary pb-1" href="/contact">{t.contact}</Link>
      </div>
      <div className="flex items-center gap-6">
      <LanguageToggle className="text-on-surface-variant font-label-sm text-label-sm" />
      <Link href="/login"><button className="gradient-button px-6 py-2 rounded-full font-bold text-white transition-all">{t.login}</button></Link>
      </div>
      </nav>
      </header>
      <main className="relative">

      <section className="relative h-[409px] flex items-center justify-center overflow-hidden">

      <div className="relative z-10 text-center px-margin-desktop">
      <h1 className="font-display-lg text-display-lg mb-4 text-primary">Get in Touch</h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Have questions about our cinematic courses? Our team of experts is ready to help you navigate your creative journey.</p>
      </div>
      </section>

      <section className="max-w-container-max mx-auto px-margin-desktop py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">

      <div className="lg:col-span-7 glass-panel p-10 rounded-[20px]">
      <h2 className="font-headline-md text-headline-md mb-8">Send us a Message</h2>
      <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant">FULL NAME</label>
      <input className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-2 focus:ring-primary-container text-on-surface" placeholder="John Doe" type="text"/>
      </div>
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant">EMAIL ADDRESS</label>
      <input className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-2 focus:ring-primary-container text-on-surface" placeholder="john@lumina.edu" type="email"/>
      </div>
      </div>
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant">SUBJECT</label>
      <select className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-2 focus:ring-primary-container text-on-surface appearance-none">
      <option>General Inquiry</option>
      <option>Program Enrollment</option>
      <option>Technical Support</option>
      <option>Media &amp; PR</option>
      </select>
      </div>
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant">MESSAGE</label>
      <textarea className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-2 focus:ring-primary-container text-on-surface" placeholder="How can we help you?" rows="5"></textarea>
      </div>
      <button className="gradient-button w-full py-4 rounded-xl font-bold text-white text-lg" type="submit">Send Message</button>
      </form>
      </div>

      <div className="lg:col-span-5 space-y-gutter">

      <div className="glass-panel p-10 rounded-[20px]">
      <h2 className="font-headline-md text-headline-md mb-8">Connect Directly</h2>
      <div className="space-y-8">
      <div className="flex items-center gap-6 group">
      <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
      <span className="material-symbols-outlined">call</span>
      </div>
      <div>
      <p className="font-label-sm text-label-sm text-on-surface-variant">PHONE</p>
      <p className="font-body-lg text-body-lg">+977 1 4XXXXXX</p>
      </div>
      </div>
      <div className="flex items-center gap-6 group">
      <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
      <span className="material-symbols-outlined">mail</span>
      </div>
      <div>
      <p className="font-label-sm text-label-sm text-on-surface-variant">EMAIL</p>
      <p className="font-body-lg text-body-lg">admissions@lumina.edu.np</p>
      </div>
      </div>
      <div className="flex items-center gap-6 group">
      <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
      <span className="material-symbols-outlined">chat</span>
      </div>
      <div>
      <p className="font-label-sm text-label-sm text-on-surface-variant">WHATSAPP</p>
      <p className="font-body-lg text-body-lg">+977 98XXXXXXXX</p>
      </div>
      </div>
      </div>
      </div>

      <div className="glass-panel p-10 rounded-[20px] bg-gradient-to-br from-surface-container-high to-surface-container">
      <h2 className="font-headline-md text-headline-md mb-6">Office Hours</h2>
      <div className="space-y-4">
      <div className="flex justify-between items-center pb-3 border-b border-white/5">
      <span className="text-on-surface-variant">Mon — Fri</span>
      <span className="font-bold">9:00 AM — 6:00 PM</span>
      </div>
      <div className="flex justify-between items-center pb-3 border-b border-white/5">
      <span className="text-on-surface-variant">Saturday</span>
      <span className="font-bold">10:00 AM — 4:00 PM</span>
      </div>
      <div className="flex justify-between items-center text-tertiary">
      <span>Sunday</span>
      <span className="font-bold uppercase tracking-widest text-xs">Closed</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </section>

      <section className="bg-surface-container-low py-20">
      <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
      <div className="order-2 lg:order-1">
      <h2 className="font-display-lg text-display-lg mb-6 text-primary">Kathmandu Campus</h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">Located in the heart of the creative district, our Kathmandu campus features state-of-the-art editing suites, sound stages, and high-performance rendering labs. Visit us to experience the hub where technology meets storytelling.</p>
      <div className="space-y-4 mb-10">
      <div className="flex items-start gap-4">
      <span className="material-symbols-outlined text-primary mt-1">location_on</span>
      <span className="font-body-md text-body-md">Maharajgunj Rd, Kathmandu 44600, Nepal</span>
      </div>
      <div className="flex items-start gap-4">
      <span className="material-symbols-outlined text-primary mt-1">commute</span>
      <span className="font-body-md text-body-md">5-minute walk from the Teaching Hospital bus stop.</span>
      </div>
      </div>
      <button className="border border-white/20 hover:border-primary px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 group">
                              Get Directions
                              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
      </button>
      </div>
      <div className="order-1 lg:order-2 h-[500px] rounded-[32px] overflow-hidden shadow-2xl border border-white/10 relative">
      <div className="w-full h-full" data-location="Kathmandu, Nepal" >
      <img className="w-full h-full object-cover grayscale-[0.3] brightness-[0.8] hover:grayscale-0 hover:brightness-100 transition-all duration-700" data-alt="A modern, high-tech architectural visualization of a design academy campus in Kathmandu. The building features large glass facades reflecting the sunset colors of deep purple and warm amber. Professional lighting highlights the sleek, minimalist structure nestled in a clean urban environment. The atmosphere is sophisticated and visionary, echoing the brand's commitment to high-end content creation and technical mastery." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGcucI6s3HSZBlogZpkI9TAqES2PaIZQ4nZKJQQjjrU0ZAM57s70DTP0NwqcW4Nq9kcsyWUtMMPV81p4mfJoZidQ_Q9nuWnjdvLNmbJdU5a_OjWu1NpEZ6Rp7CjUtUXlOYI1Hdzx1rGq55O_3aNQfHDoMhAIXmlpYPY4O0NhbfE4kIMFlrfg-bVpND0RS4SJRJ6Spijc7mwYxdacdnwUbpRWv3kFQheGqk9u9lnuMMS6amsDY5OGrgpkX-fDaPZa_O-5H0itlLeTA"/>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none"></div>
      </div>
      </div>
      </section>

      <section className="max-w-container-max mx-auto px-margin-desktop py-20">
      <div className="text-center mb-16">
      <h2 className="font-display-lg text-display-lg mb-4">Frequently Asked Questions</h2>
      <p className="text-on-surface-variant font-body-lg">Quick answers to common questions about our academy.</p>
      </div>
      <div className="max-w-3xl mx-auto space-y-4">

      <div className="accordion-item glass-panel rounded-2xl transition-all duration-300">
      <button className="accordion-trigger w-full flex justify-between items-center p-6 text-left" onClick={(e) => toggleAccordion(e.currentTarget)}>
      <span className="font-headline-md text-headline-md text-lg">What are the prerequisites for the Master's in Visual Effects?</span>
      <span className="material-symbols-outlined accordion-icon transition-transform duration-300">expand_more</span>
      </button>
      <div className="accordion-content">
      <div className="px-6 pb-6 text-on-surface-variant font-body-md border-t border-white/5 pt-4">
                                  Applicants should have a basic understanding of Adobe Creative Suite and a portfolio of digital work. Prior experience in 3D modeling or video editing is preferred but not mandatory as we offer foundational modules.
                              </div>
      </div>
      </div>

      <div className="accordion-item glass-panel rounded-2xl transition-all duration-300">
      <button className="accordion-trigger w-full flex justify-between items-center p-6 text-left" onClick={(e) => toggleAccordion(e.currentTarget)}>
      <span className="font-headline-md text-headline-md text-lg">Do you offer financial aid or scholarships?</span>
      <span className="material-symbols-outlined accordion-icon transition-transform duration-300">expand_more</span>
      </button>
      <div className="accordion-content">
      <div className="px-6 pb-6 text-on-surface-variant font-body-md border-t border-white/5 pt-4">
                                  Yes, Lumina Academy offers merit-based scholarships for the top 5% of applicants each semester. We also have installment plans for all our full-time programs to make professional education more accessible.
                              </div>
      </div>
      </div>

      <div className="accordion-item glass-panel rounded-2xl transition-all duration-300">
      <button className="accordion-trigger w-full flex justify-between items-center p-6 text-left" onClick={(e) => toggleAccordion(e.currentTarget)}>
      <span className="font-headline-md text-headline-md text-lg">Are the certifications internationally recognized?</span>
      <span className="material-symbols-outlined accordion-icon transition-transform duration-300">expand_more</span>
      </button>
      <div className="accordion-content">
      <div className="px-6 pb-6 text-on-surface-variant font-body-md border-t border-white/5 pt-4">
                                  Our courses are developed in partnership with industry leaders like Blackmagic Design and Unreal Engine. Upon completion, you receive industry-standard certifications that are highly valued by creative studios globally.
                              </div>
      </div>
      </div>

      <div className="accordion-item glass-panel rounded-2xl transition-all duration-300">
      <button className="accordion-trigger w-full flex justify-between items-center p-6 text-left" onClick={(e) => toggleAccordion(e.currentTarget)}>
      <span className="font-headline-md text-headline-md text-lg">Can I book a personalized campus tour?</span>
      <span className="material-symbols-outlined accordion-icon transition-transform duration-300">expand_more</span>
      </button>
      <div className="accordion-content">
      <div className="px-6 pb-6 text-on-surface-variant font-body-md border-t border-white/5 pt-4">
                                  Absolutely. We encourage prospective students to visit. You can book a tour via the 'Booking' tab in our navigation menu or by contacting our admissions office directly at the phone number listed above.
                              </div>
      </div>
      </div>
      </div>
      </section>
      </main>

      <footer className="w-full py-20 bg-surface-container-lowest border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">
      <div className="space-y-6">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Lumina Academy</div>
      <p className="text-on-surface-variant font-body-md">Empowering the next generation of visual storytellers through technical mastery and artistic vision.</p>
      </div>
      <div>
      <h4 className="font-bold text-on-surface mb-6">{t.quickLinks}</h4>
      <ul className="space-y-4 text-on-surface-variant">
      <li><a className="hover:text-primary transition-colors" href="#">Courses</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Admissions</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Faculty</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Career Hub</a></li>
      </ul>
      </div>
      <div>
      <h4 className="font-bold text-on-surface mb-6">{t.legal}</h4>
      <ul className="space-y-4 text-on-surface-variant">
      <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Cookie Policy</a></li>
      </ul>
      </div>
      <div>
      <h4 className="font-bold text-on-surface mb-6">{t.newsletter}</h4>
      <p className="text-on-surface-variant mb-4">Stay updated with creative workshops.</p>
      <div className="flex bg-surface-container rounded-lg p-1">
      <input className="bg-transparent border-none focus:ring-0 text-sm px-4 w-full" placeholder="Your email" type="email"/>
      <button className="bg-primary-container text-white px-4 py-2 rounded-md font-bold text-sm">Join</button>
      </div>
      </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-on-surface-variant text-sm">© 2024 Lumina Academy. All rights reserved.</p>
      <div className="flex gap-6">
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">share</span></a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">alternate_email</span></a>
      </div>
      </div>
      </footer>
    </>
  );
}
