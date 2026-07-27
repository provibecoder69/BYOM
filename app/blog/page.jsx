"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "../components/LanguageToggle";

export default function BlogPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Blog | Lumina Academy";
  }, []);

  useEffect(() => {

    // Smooth hover micro-interactions on article cards
    const articles = document.querySelectorAll("article");
    const handlers = [];
    articles.forEach((card) => {
      const h3 = card.querySelector("h3");
      if (!h3) return;
      const enter = () => h3.classList.add("translate-x-1");
      const leave = () => h3.classList.remove("translate-x-1");
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      handlers.push([card, enter, leave]);
    });
    return () => handlers.forEach(([card, enter, leave]) => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    });
  }, []);

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <nav className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="font-display-lg text-display-lg font-bold text-primary">Lumina Academy</div>
      <div className="hidden md:flex items-center gap-8">
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors ease-out duration-300 hover:scale-105 active:scale-95" href="/">{t.home}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors ease-out duration-300 hover:scale-105 active:scale-95" href="/programs">{t.programs}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors ease-out duration-300 hover:scale-105 active:scale-95" href="/book-seat">{t.booking}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors ease-out duration-300 hover:scale-105 active:scale-95" href="/video-library">{t.videos}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors ease-out duration-300 hover:scale-105 active:scale-95" href="/gallery">{t.gallery}</Link>
      <Link className="font-body-md text-body-md text-primary border-b-2 border-primary pb-1 ease-out duration-300 active:scale-95" href="/blog">{t.blog}</Link>
      <Link className="font-body-md text-body-md text-on-surface-variant hover:text-on-surface transition-colors ease-out duration-300 hover:scale-105 active:scale-95" href="/contact">{t.contact}</Link>
      </div>
      <div className="flex items-center gap-6">
      <LanguageToggle className="font-body-md text-body-md text-on-surface-variant cursor-pointer" />
      <Link href="/login"><button className="px-6 py-2 primary-gradient text-on-primary font-bold rounded-full transition-all duration-300 hover:scale-105 active:scale-95">{t.login}</button></Link>
      </div>
      </nav>
      </header>
      <main className="max-w-container-max mx-auto px-margin-desktop py-12">

      <section className="mb-16 relative group cursor-pointer overflow-hidden rounded-[20px] h-[520px]">
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="A cinematic, wide-screen photograph of a high-end film production set at night. The scene is illuminated by glowing neon purple and blue studio lights, creating deep shadows and vibrant highlights. A professional cinema camera is in the foreground, focused on a stylized set. The overall mood is mysterious, creative, and professional, perfectly capturing the Lumina Academy aesthetic of technical artistry." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCsXs5DNjWAvCsy6tcDLQVceLdQ-4lqb0SVsvepxZSoJcTJZjn9IHfrANUuuAVxTMpe28PJJFC_pOCPow0x41RnZTWVchi4RkImyaApAAXdlHVcPKrgzQ-bO7UCp7go1tYg8i17FE44XmHN4BGLyfOyYxIcYbhrpGD0XJGhfUnj3K--rH4ioQVsp5UPoRpc02Ux5ytz8eDg62qez-Inw8JJYdXemGDGu2PomyBD7nm1E8pEy1_vMS7iGykp57CAmO-cIJwV86HZ6PI')"}}>
      </div>
      <div className="absolute inset-0 article-gradient"></div>
      <div className="absolute bottom-0 left-0 p-12 w-full md:w-3/4">
      <span className="inline-block px-4 py-1 glass-card text-primary font-label-sm text-label-sm rounded-full mb-6">Featured Story</span>
      <h1 className="font-display-lg text-display-lg mb-4 leading-tight">Mastering Neural Cinematic Rendering: The Future of AI in Filmmaking</h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 line-clamp-2">Explore how generative AI is reshaping the post-production landscape, from automated rotoscoping to neural-driven color grading techniques used in modern blockbusters.</p>
      <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full border border-white/20 bg-cover" data-alt="Close-up portrait of a professional male creative director with glasses, looking thoughtfully into the camera against a blurred studio background with purple lighting." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC87geNd1r3ON7f4Lzj2Z1HpqPIMWf6I7U8JGGW9bCFlZbnAbFurUDKXPkON4ZmJszau8glPVRoiPiJ_Swda2XoJgqnp8Sw8lfUHIu1mQSlcyuqLoLNJFoRxABRPwzoEsVLSrSWLHZUoLUJQUeFFbrARRraLFhOb76caIXqMBKDAz3_tMf2WSShDO-cwsW03X3M9pc3eVIYG-6QC0ew-HOcHwNwLIg9ARtlxkKBFE9O8Wge4Rn7oHJXc4CMTSnsnzCkQbA7lvy4lxQ')"}}></div>
      <div>
      <p className="font-body-md text-body-md font-bold">Marcus Thorne</p>
      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Senior Instructor • 8 Min Read</p>
      </div>
      </div>
      </div>
      </section>
      <div className="grid grid-cols-12 gap-gutter">

      <div className="col-span-12 lg:col-span-8 space-y-12">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
      <h2 className="font-headline-md text-headline-md">Latest Insights</h2>
      <div className="flex gap-4">
      <button className="font-label-sm text-label-sm text-primary hover:underline">Recent</button>
      <button className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface">Trending</button>
      </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">

      <article className="group cursor-pointer">
      <div className="relative h-64 rounded-[20px] overflow-hidden mb-4">
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="A top-down view of a modern editing suite with dual monitors displaying complex video editing software timelines. A sleek mechanical keyboard and a high-precision mouse sit on a desk illuminated by soft, ambient purple LED strips. Clean, professional workspace aesthetic with dark textures." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCozVzhuMj2J1AdUcWLoaDyn5Pkw2Jh7oU8i9I63XQlGrlcMX3KsLAi0BbweC_HCJRhZBn4E03pivFFtPLitaQvxXME9RZXI_a9GE5UCyWqWhRK0sg5satNituwt0Fr-gJrMykcjpJzJvflfmzp0SBbAuS0nJQP_6rNzDkicXcWC3RDV1P_U5dOrIBg5iAjK_JLTZac6nWIv-dFNgbeBFlrfTMhkn7z_lMYCwSfxwatsewXU0ZfRBig22si1Pijx9TSIjWssgy1ANM')"}}></div>
      <span className="absolute top-4 right-4 glass-card px-3 py-1 text-label-sm font-label-sm rounded-lg">Editing</span>
      </div>
      <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-primary transition-colors">Advanced 8K Workflow Optimization</h3>
      <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">How to maintain buttery smooth playback while working with massive raw files without breaking your hardware.</p>
      </article>

      <article className="group cursor-pointer">
      <div className="relative h-64 rounded-[20px] overflow-hidden mb-4">
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="Abstract digital visualization of artificial intelligence nodes connecting in a neural network. Vibrant glowing lines of light in shades of violet and cyan against a deep obsidian background. Represents the intersection of technology and creativity." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD0HiFNn5YSRRqQ-CVirBzQ3mHZX6lvfE9NZKoqfctlPy149UKZk48DFuLLS8gGmVM2RJSlYVJZiAp3a06E96lWvn7ehHK3AfkAVEM48GFlA88x0qxZXFEHanWNd2OfX7ipnqRj4niaa0bzjc477rlL5-lC3--n_fuLM6cIEdvsiwWTRbR6nuB6PY0YMoVO2F9ITT3wtg5Xzu0p6GnlFNEccr0Dlf73mx3EtUQIylPQS3TEqwlLjh0_3-Cq9WFM6hwEsJjr5YDnM_s')"}}></div>
      <span className="absolute top-4 right-4 glass-card px-3 py-1 text-label-sm font-label-sm rounded-lg">AI Tools</span>
      </div>
      <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-primary transition-colors">Stable Diffusion for Storyboarding</h3>
      <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">Bridging the gap between conceptual imagination and director-ready pitch decks using localized LLMs.</p>
      </article>

      <article className="group cursor-pointer">
      <div className="relative h-64 rounded-[20px] overflow-hidden mb-4">
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="High-fashion brand identity presentation on a sleek tablet device. The screen shows minimalist typography and bold, high-contrast imagery. Surrounding the tablet are designer tools like a stylus and swatches in a moody, professionally lit studio." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA__HNZ3WU-Z9cDV6TKWepkd80kbaAr9zvkk924f_WwnQJT9mc6oNVC73ZO7VetYRL8gxwgQmYpkc77MmMDv3V_E_iLpzLBYDfxOtf1bahBMyoJbad30nFF2ECi_7tkS7O3G-pN97h0fhAgJi9gpT0qn9WIFS-bRB4tVoJr6d2Tnr7c9bLElnKippBfjVT4JH-LyO5pSBHZoF0bQ2l8KKR_wcDOaO2QnMEv6hE_5Lg6EAL5r_oguvclAFnXfT31_7-0zBhnpSXO8AM')"}}></div>
      <span className="absolute top-4 right-4 glass-card px-3 py-1 text-label-sm font-label-sm rounded-lg">Branding</span>
      </div>
      <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-primary transition-colors">Visual Identity for Content Creators</h3>
      <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">Why your personal brand's color science matters more than your logo in the 2024 attention economy.</p>
      </article>

      <article className="group cursor-pointer">
      <div className="relative h-64 rounded-[20px] overflow-hidden mb-4">
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="Close-up of a high-end sound mixing board in a dimly lit studio. The faders are glowing with warm orange and cool blue light indicators. Soft bokeh circles of light in the background suggest a professional atmosphere dedicated to audio excellence." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAp6sCAiN6gqeVSWrfEEH4FDMJy28LlOdDj3kEMHvV7NdIzYebL6NpxWVHlA08jDaUbutl7W269rbqcr6dLJuxeY2C6vTKHCe4_Tz8tjkfXVeGWJPqhBW4WsaW0a8cQkHDwnA9otSYwb9XG5q3nmTjjwuijfD15BxZqoG64IOlrdS6TxgQ56IVUgoG4feORGV1sb1UgFZAvNuTn6fpMAVc5n1YKpCJm4I8cHLfLjlBvmTe4NAlZvgH4E4yD6foJx5Gsf_uDfsLkCJk')"}}></div>
      <span className="absolute top-4 right-4 glass-card px-3 py-1 text-label-sm font-label-sm rounded-lg">Sound Design</span>
      </div>
      <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-primary transition-colors">Spatial Audio in Mobile Cinema</h3>
      <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">Leveraging binaural recording techniques to create immersive experiences for headphone-first audiences.</p>
      </article>
      </div>
      <div className="pt-8 flex justify-center">
      <button className="px-8 py-3 border border-white/20 rounded-full font-body-md text-body-md hover:bg-white/5 transition-all inner-glow active:scale-95">Load More Articles</button>
      </div>
      </div>

      <aside className="col-span-12 lg:col-span-4 space-y-12">

      <div className="glass-card p-8 rounded-[20px]">
      <h4 className="font-headline-md text-headline-md mb-6">Explore</h4>
      <div className="relative">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
      <input className="w-full pl-12 pr-4 py-3 bg-surface-container-high border-none rounded-xl text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="Search articles..." type="text"/>
      </div>
      </div>

      <div className="glass-card p-8 rounded-[20px]">
      <h4 className="font-headline-md text-headline-md mb-6">Trending Now</h4>
      <div className="space-y-6">
      <a className="flex gap-4 group" href="#">
      <div className="w-16 h-16 shrink-0 rounded-lg bg-cover bg-center" data-alt="Abstract colorful neon waves representing digital data flow, stylized as a thumbnail." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCEkQSn73kW6_wdQTCtDA8uIp3AKVflv7HcTNFxuWJHuMxkWqQfZNVx8AlYX9GtSEpZanPLwvX8GvJ9YW5d2kQXS4D_8VLiv_6yERnDXWE_Q9hIU2-g7tq2Y77cQYGa350PcWjLL95rd8vlm1lBOiTV2_k-3mMMKrflW2hTvi3TSRnmaUwUW_RTehekONE37FFZvNjeWupuq1fiqHfJWU1nVbb7wzzHT6SVVZgslxNi0upvZYtyLUVYyIr7r7Ep7syhrT0ii42ThXo')"}}></div>
      <div>
      <h5 className="font-body-md text-body-md font-bold group-hover:text-primary transition-colors line-clamp-2">Top 10 Lenses for Vertical Video in 2024</h5>
      <p className="text-label-sm text-on-surface-variant">12k Views</p>
      </div>
      </a>
      <a className="flex gap-4 group" href="#">
      <div className="w-16 h-16 shrink-0 rounded-lg bg-cover bg-center" data-alt="A stylized graphic of a creator profile icon with glowing verification badges." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPJI7ml_0Sy74UN6O5_Oes0gNyNfKs_P-iRFri_2EWxz9PspSmSsyoV5wR7tz-iiyxaHIoVT1LnZrIPsMs01v-5YPEfsJeizXkD7oCk-ZjY8rgGqXthJjeYRkwsYr4XBm2L0e4G-S-enJF6o_FLMh75VpJb94juv7NrNVA01lPMe0NK2rjxRIw1eS0ubDGPUr37LzbXrVI_GMvZMLQJTRwVXr-UMK0GTl--UyQ7xZ6im5s6SdeZCr1R05XNho0DXyTHY8h--pVfQc')"}}></div>
      <div>
      <h5 className="font-body-md text-body-md font-bold group-hover:text-primary transition-colors line-clamp-2">Monetizing Your Academy Journey</h5>
      <p className="text-label-sm text-on-surface-variant">8.5k Views</p>
      </div>
      </a>
      <a className="flex gap-4 group" href="#">
      <div className="w-16 h-16 shrink-0 rounded-lg bg-cover bg-center" data-alt="A high-contrast cinematic shot of a person walking through a misty forest at dawn." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBSY9b66jMRFbp3E_2oCcKVLwqyKcrnQj9Xd5lLFr1s384FNoaRqwLdcgfl42Xg9PCRtm3cV6qHjOiKaru7GkFOZ3lAum69UTpmPfv2ddHOxs_0MsQHR4mLoEXUM7RPC2kaaGeD1G8V9FNY2vc8F5Fg5pcpAMHu6HTsfGMNWqZyXjDPzHGDbVVoTtXS4RIoCUwGgqC0bUWbRhua4x1OBwjV3fF7Wc-OtmLSVTRLOR9N-xbfc1W3JHLZdBgOyqM-kuS_IbdM1-X9Zq0')"}}></div>
      <div>
      <h5 className="font-body-md text-body-md font-bold group-hover:text-primary transition-colors line-clamp-2">The Art of Minimalist Storytelling</h5>
      <p className="text-label-sm text-on-surface-variant">5.2k Views</p>
      </div>
      </a>
      </div>
      </div>

      <div className="relative overflow-hidden p-8 rounded-[20px] primary-gradient text-on-primary">

      <div className="relative z-10">
      <h4 className="font-headline-md text-headline-md mb-4">Level Up Your Feed</h4>
      <p className="font-body-md text-body-md mb-6 opacity-90">Join 50,000+ creators receiving weekly insights on high-end production and AI workflows.</p>
      <div className="space-y-3">
      <input className="w-full px-4 py-3 bg-white/20 border border-white/20 rounded-xl placeholder:text-white/60 focus:outline-none focus:bg-white/30 transition-all text-white" placeholder="Enter your email" type="email"/>
      <button className="w-full py-3 bg-white text-primary-container font-bold rounded-xl hover:shadow-lg transition-all active:scale-95">Subscribe Now</button>
      </div>
      <p className="text-[11px] mt-4 opacity-70 text-center uppercase tracking-tighter font-semibold">Zero spam. Just inspiration.</p>
      </div>
      </div>

      <div className="glass-card p-8 rounded-[20px]">
      <h4 className="font-headline-md text-headline-md mb-6">Categories</h4>
      <div className="flex flex-wrap gap-2">
      <a className="px-4 py-2 bg-surface-container-high hover:bg-primary-container hover:text-white rounded-full text-label-sm font-label-sm transition-all" href="#">Filmmaking</a>
      <a className="px-4 py-2 bg-surface-container-high hover:bg-primary-container hover:text-white rounded-full text-label-sm font-label-sm transition-all" href="#">VFX</a>
      <a className="px-4 py-2 bg-surface-container-high hover:bg-primary-container hover:text-white rounded-full text-label-sm font-label-sm transition-all" href="#">Career</a>
      <a className="px-4 py-2 bg-surface-container-high hover:bg-primary-container hover:text-white rounded-full text-label-sm font-label-sm transition-all" href="#">Lighting</a>
      <a className="px-4 py-2 bg-surface-container-high hover:bg-primary-container hover:text-white rounded-full text-label-sm font-label-sm transition-all" href="#">YouTube</a>
      <a className="px-4 py-2 bg-surface-container-high hover:bg-primary-container hover:text-white rounded-full text-label-sm font-label-sm transition-all" href="#">Audio</a>
      </div>
      </div>
      </aside>
      </div>
      </main>

      <footer className="w-full py-20 bg-surface-container-lowest border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">
      <div className="space-y-6">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Lumina Academy</div>
      <p className="text-on-surface-variant font-body-md text-body-md">Empowering the next generation of visual storytellers through technical excellence and creative courage.</p>
      </div>
      <div>
      <h5 className="text-primary font-bold font-body-md text-body-md mb-6">{t.quickLinks}</h5>
      <ul className="space-y-4">
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Courses</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Mentorship</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Showcase</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Events</a></li>
      </ul>
      </div>
      <div>
      <h5 className="text-primary font-bold font-body-md text-body-md mb-6">{t.legal}</h5>
      <ul className="space-y-4">
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Terms of Service</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Privacy Policy</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Refund Policy</a></li>
      </ul>
      </div>
      <div>
      <h5 className="text-primary font-bold font-body-md text-body-md mb-6">Connect</h5>
      <div className="flex gap-4 mb-6">
      <a className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-primary-container transition-all" href="#">
      <span className="material-symbols-outlined text-on-surface text-[20px]">public</span>
      </a>
      <a className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-primary-container transition-all" href="#">
      <span className="material-symbols-outlined text-on-surface text-[20px]">movie</span>
      </a>
      <a className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-primary-container transition-all" href="#">
      <span className="material-symbols-outlined text-on-surface text-[20px]">photo_camera</span>
      </a>
      </div>
      <p className="text-label-sm text-on-surface-variant">© 2024 Lumina Academy. All rights reserved.</p>
      </div>
      </div>
      </footer>
    </>
  );
}
