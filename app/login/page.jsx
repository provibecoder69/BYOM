"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function LoginSignupPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Login / Sign Up | Lumina Academy";
  }, []);

  useEffect(() => {

    // Tab switching between Login and Register
    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");
    const loginSection = document.getElementById("login-section");
    const registerSection = document.getElementById("register-section");

    const showLogin = () => {
      tabLogin?.classList.add("active", "text-primary");
      tabLogin?.classList.remove("text-on-surface-variant");
      tabRegister?.classList.remove("active", "text-primary");
      tabRegister?.classList.add("text-on-surface-variant");
      loginSection?.classList.remove("hide");
      registerSection?.classList.add("hide");
    };
    const showRegister = () => {
      tabRegister?.classList.add("active", "text-primary");
      tabRegister?.classList.remove("text-on-surface-variant");
      tabLogin?.classList.remove("active", "text-primary");
      tabLogin?.classList.add("text-on-surface-variant");
      registerSection?.classList.remove("hide");
      loginSection?.classList.add("hide");
    };
    tabLogin?.addEventListener("click", showLogin);
    tabRegister?.addEventListener("click", showRegister);

    const buttons = document.querySelectorAll("button");
    const downHandlers = [];
    buttons.forEach((btn) => {
      const down = () => btn.classList.add("scale-95");
      const up = () => btn.classList.remove("scale-95");
      btn.addEventListener("mousedown", down);
      btn.addEventListener("mouseup", up);
      btn.addEventListener("mouseleave", up);
      downHandlers.push([btn, down, up]);
    });

    return () => {
      tabLogin?.removeEventListener("click", showLogin);
      tabRegister?.removeEventListener("click", showRegister);
      downHandlers.forEach(([btn, down, up]) => {
        btn.removeEventListener("mousedown", down);
        btn.removeEventListener("mouseup", up);
        btn.removeEventListener("mouseleave", up);
      });
    };
  }, []);

  return (
    <>
      <main className="flex min-h-screen w-full relative">

      <section className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-surface-container-lowest">


      <div className="absolute inset-0 z-10 w-full h-full">
      <div className="w-full h-full bg-cover bg-center transition-transform duration-10000 hover:scale-110" data-alt="A cinematic, high-end photography studio setup featuring a professional cinema camera on a stabilizer. The background shows a dark, moodily lit studio with soft purple and blue ambient rim lighting. High-tech equipment, including LED panels and audio recorders, is visible but blurred in the background. The aesthetic is ultra-modern and professional, emphasizing premium content creation and technical mastery for Lumina Academy." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCOgEFG0JawXgnF3-K-zKkpHDCpcateyVL5hw2zHeUPZ9yghbgRcZdy1oZLYWklntT3PYXU-HCtDQz1WO8xAI7j5eJr1JM-e9VHC-Y_NRfAHrVjUfzsDZ8jdfBvS_NlY-ILFmviwZc84auyP4JFAb0jHGD0X5yK3TMFhg8NB14Lp9FBlb2SMS0l6EEm5nnNrQm_qP1wAmDG2AJJANNOlAukHZ0UN5LmHK7QzRJh6N4obHfHQpgUtzIRzE2SljWcS-y6U15xps9EkAI')"}}>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90"></div>
      </div>

      <div className="relative z-20 flex flex-col justify-end p-20 w-full">
      <h1 className="font-display-lg text-display-lg font-bold text-on-primary-container mb-4">
                          Master the <span className="text-primary-container">Art of Vision</span>
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                          Join a global community of elite creators. From cinematic production to digital storytelling, Lumina Academy provides the tools to turn your vision into reality.
                      </p>
      </div>
      </section>

      <section className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">

      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="w-full max-w-md z-10">

      <div className="lg:hidden mb-12 text-center">
      <span className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Lumina Academy</span>
      </div>

      <div className="glass-card rounded-[24px] p-8 md:p-10 shadow-2xl">

      <div className="flex border-b border-white/10 mb-8">
      <button className="auth-tab active flex-1 pb-4 font-headline-md text-headline-md text-center transition-all duration-300" id="tab-login">{t.login}</button>
      <button className="auth-tab flex-1 pb-4 font-headline-md text-headline-md text-center text-on-surface-variant hover:text-on-surface transition-all duration-300" id="tab-register">Register</button>
      </div>

      <div id="login-section">
      <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Welcome Back</h2>
      <form className="space-y-5" onsubmit="return false;">
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant block ml-1">Email Address</label>
      <div className="relative">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">mail</span>
      <input className="form-input w-full bg-surface-container-low border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:outline-none" placeholder="name@domain.com" type="email"/>
      </div>
      </div>
      <div className="space-y-2">
      <div className="flex justify-between items-center px-1">
      <label className="font-label-sm text-label-sm text-on-surface-variant">Password</label>
      <a className="font-label-sm text-label-sm text-primary hover:underline" href="#">Forgot?</a>
      </div>
      <div className="relative">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">lock</span>
      <input className="form-input w-full bg-surface-container-low border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:outline-none" placeholder="••••••••" type="password"/>
      </div>
      </div>
      <button className="btn-gradient w-full py-4 rounded-xl font-headline-md text-headline-md text-white shadow-lg mt-4" type="submit">
                                      Sign In
                                  </button>
      </form>
      </div>

      <div className="hide" id="register-section">
      <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Create Account</h2>
      <form className="space-y-4" onsubmit="return false;">
      <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant block ml-1">First Name</label>
      <input className="form-input w-full bg-surface-container-low border-white/5 rounded-xl py-3 pl-4 pr-4 text-on-surface placeholder:text-outline/50 focus:outline-none" placeholder="John" type="text"/>
      </div>
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant block ml-1">Last Name</label>
      <input className="form-input w-full bg-surface-container-low border-white/5 rounded-xl py-3 pl-4 pr-4 text-on-surface placeholder:text-outline/50 focus:outline-none" placeholder="Doe" type="text"/>
      </div>
      </div>
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant block ml-1">Email Address</label>
      <input className="form-input w-full bg-surface-container-low border-white/5 rounded-xl py-3 pl-4 pr-4 text-on-surface placeholder:text-outline/50 focus:outline-none" placeholder="name@domain.com" type="email"/>
      </div>
      <div className="space-y-2">
      <label className="font-label-sm text-label-sm text-on-surface-variant block ml-1">Password</label>
      <input className="form-input w-full bg-surface-container-low border-white/5 rounded-xl py-3 pl-4 pr-4 text-on-surface placeholder:text-outline/50 focus:outline-none" placeholder="Min. 8 characters" type="password"/>
      </div>
      <div className="flex items-start gap-2 mt-2">
      <input className="mt-1 rounded border-white/10 bg-surface-container-low text-primary-container focus:ring-primary-container" id="terms" type="checkbox"/>
      <label className="font-label-sm text-label-sm text-on-surface-variant leading-tight" htmlFor="terms">
                                          I agree to the <a className="text-primary hover:underline" href="#">Terms of Service</a> and <a className="text-primary hover:underline" href="#">Privacy Policy</a>.
                                      </label>
      </div>
      <button className="btn-gradient w-full py-4 rounded-xl font-headline-md text-headline-md text-white shadow-lg mt-4" type="submit">
                                      Create Account
                                  </button>
      </form>
      </div>

      <div className="relative my-8">
      <div className="absolute inset-0 flex items-center">
      <div className="w-full border-t border-white/10"></div>
      </div>
      <div className="relative flex justify-center text-label-sm uppercase">
      <span className="bg-[#1e293b] px-4 text-on-surface-variant">Or continue with</span>
      </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
      <button className="flex items-center justify-center gap-3 bg-surface-container-low hover:bg-white/5 border border-white/5 rounded-xl py-3 transition-all duration-300">
      <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.51-3.51C17.91 1.25 15.2 0 12 0 7.31 0 3.25 2.69 1.2 6.64l4.13 3.21C6.31 7.15 8.95 5.04 12 5.04z" fill="#EA4335"></path>
      <path d="M23.49 12.27c0-.8-.07-1.56-.19-2.31H12v4.38h6.45c-.28 1.44-1.11 2.66-2.33 3.47l3.61 2.8c2.12-1.95 3.76-4.83 3.76-8.34z" fill="#4285F4"></path>
      <path d="M5.33 14.73C5.07 13.97 4.93 13.15 4.93 12.3c0-.85.14-1.67.4-2.43L1.2 6.66C.44 8.21 0 9.95 0 11.8c0 1.85.44 3.59 1.2 5.14l4.13-3.21z" fill="#FBBC05"></path>
      <path d="M12 24c3.24 0 5.97-1.07 7.96-2.91l-3.61-2.8c-1.12.75-2.55 1.2-4.35 1.2-3.05 0-5.69-2.11-6.67-4.96l-4.13 3.21C3.25 21.31 7.31 24 12 24z" fill="#34A853"></path>
      </svg>
      <span className="font-label-sm text-on-surface">Google</span>
      </button>
      <button className="flex items-center justify-center gap-3 bg-surface-container-low hover:bg-white/5 border border-white/5 rounded-xl py-3 transition-all duration-300">
      <svg className="w-5 h-5 fill-[#1877F2]" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
      </svg>
      <span className="font-label-sm text-on-surface">Facebook</span>
      </button>
      </div>
      </div>

      <p className="text-center mt-8 font-label-sm text-on-surface-variant">
                          © 2024 Lumina Academy. All rights reserved. 
                          <br className="md:hidden"/>
      <a className="hover:text-primary mx-2 transition-colors" href="#">Support</a> • 
                          <a className="hover:text-primary mx-2 transition-colors" href="#">Privacy</a>
      </p>
      </div>
      </section>
      </main>
    </>
  );
}
