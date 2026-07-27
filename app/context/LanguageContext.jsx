"use client";

import { createContext, useContext, useEffect, useState } from "react";

const dictionaries = {
  en: {
    home: "Home",
    programs: "Programs",
    allPrograms: "All Programs",
    booking: "Booking",
    videos: "Videos",
    videoTutorials: "Video Tutorials",
    gallery: "Gallery",
    studentGallery: "Student Gallery",
    blog: "Blog",
    contact: "Contact",
    notifications: "Notifications",
    login: "Login",
    ourMentors: "Our Mentors",
    quickLinks: "Quick Links",
    legal: "Legal",
    newsletter: "Newsletter",
    langLabel: "EN",
  },
  np: {
    home: "गृहपृष्ठ",
    programs: "कार्यक्रमहरू",
    allPrograms: "सबै कार्यक्रमहरू",
    booking: "बुकिङ",
    videos: "भिडियोहरू",
    videoTutorials: "भिडियो ट्युटोरियलहरू",
    gallery: "ग्यालरी",
    studentGallery: "विद्यार्थी ग्यालरी",
    blog: "ब्लग",
    contact: "सम्पर्क",
    notifications: "सूचनाहरू",
    login: "लगइन",
    ourMentors: "हाम्रा गुरुहरू",
    quickLinks: "द्रुत लिङ्कहरू",
    legal: "कानूनी",
    newsletter: "न्यूजलेटर",
    langLabel: "NP",
  },
};

const LanguageContext = createContext({
  lang: "en",
  t: dictionaries.en,
  toggleLanguage: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  // Restore saved preference on mount
  useEffect(() => {
    const saved = window.localStorage.getItem("lumina-lang");
    if (saved === "en" || saved === "np") {
      setLang(saved);
    }
  }, []);

  const toggleLanguage = () => {
    setLang((prev) => {
      const next = prev === "en" ? "np" : "en";
      window.localStorage.setItem("lumina-lang", next);
      return next;
    });
  };

  const value = {
    lang,
    t: dictionaries[lang],
    toggleLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
