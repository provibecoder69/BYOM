"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "../components/LanguageToggle";

export default function GalleryPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Gallery & Success Stories | Lumina Academy";
  }, []);

  useEffect(() => {

    // Testimonial carousel + masonry parallax
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const container = document.getElementById("testimonialContainer");

    const animate = (dir) => {
      if (!container) return;
      container.style.opacity = "0";
      container.style.transform = `translateX(${dir * 20}px)`;
      setTimeout(() => {
        container.style.opacity = "1";
        container.style.transform = "translateX(0)";
      }, 300);
    };
    const onNext = () => animate(1);
    const onPrev = () => animate(-1);
    nextBtn?.addEventListener("click", onNext);
    prevBtn?.addEventListener("click", onPrev);

    const onScroll = () => {
      const items = document.querySelectorAll(".masonry-item");
      items.forEach((item, index) => {
        const speed = ((index % 3) + 1) * 0.05;
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const yPos = -(rect.top * speed);
          item.style.transform = `translateY(${yPos}px)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll);

    return () => {
      nextBtn?.removeEventListener("click", onNext);
      prevBtn?.removeEventListener("click", onPrev);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <nav className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="font-display-lg text-display-lg font-bold text-primary tracking-tighter">Lumina Academy</div>
      <div className="hidden md:flex items-center gap-8">
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 hover:bg-white/5 p-2 rounded-lg" href="/">{t.home}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 hover:bg-white/5 p-2 rounded-lg" href="/programs">{t.programs}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 hover:bg-white/5 p-2 rounded-lg" href="/book-seat">{t.booking}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 hover:bg-white/5 p-2 rounded-lg" href="/video-library">{t.videos}</Link>
      <Link className="text-primary border-b-2 border-primary pb-1 font-body-md text-body-md transition-all" href="/gallery">{t.gallery}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 hover:bg-white/5 p-2 rounded-lg" href="/blog">{t.blog}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md hover:scale-105 hover:bg-white/5 p-2 rounded-lg" href="/contact">{t.contact}</Link>
      </div>
      <div className="flex items-center gap-4">
      <LanguageToggle className="text-on-surface-variant font-label-sm text-label-sm cursor-pointer hover:text-primary transition-colors" />
      <Link href="/login"><button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-body-md font-bold hover:scale-105 transition-all active:scale-95">{t.login}</button></Link>
      </div>
      </nav>
      </header>
      <main className="relative">

      <div className="absolute top-0 right-0 -z-10 w-full h-[800px] overflow-hidden opacity-30">

      </div>

      <section className="pt-20 pb-12 px-margin-desktop max-w-container-max mx-auto">
      <div className="flex flex-col items-center text-center space-y-4">
      <span className="text-primary-container font-label-sm tracking-[0.2em] uppercase">The Creative Canvas</span>
      <h1 className="font-display-lg text-display-lg font-extrabold tracking-tight">Visual Journey</h1>
      <p className="font-nepali-body text-nepali-body text-on-surface-variant max-w-2xl">
                          हाम्रो स्टुडियो र सिर्जनात्मक वातावरणको एक झलक। <br/>
                          Explore our high-end studio spaces and the technical artistry in motion.
                      </p>
      </div>
      </section>

      <section className="px-margin-desktop max-w-container-max mx-auto pb-32">
      <div className="masonry-grid gap-gutter">

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A professional cinematography studio with high-end RED cameras and ARRI lighting kits. The scene is bathed in a cinematic teal and orange glow, showcasing a sleek, modern workspace for digital creators. High-resolution texture, sharp focus, 8k professional photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaOH4tAqTTu1EiFHHGuB8WwCxFs_eLmfuHAwVwy3AqyYzQTR-E7EN_hGLUvH1ccRYfUg7FCWQiVw-h6_7QTKhmh4oaqyCmuxiYm6ylbEJEBa8Z1Tv2eSpnhi8mWLDaOGEH4APsjknrFbVEMPGD0FiGH9X1LbeWruMkMd8f89aNPBHi2a20WAsAR2HY75bmPFBVvVw9KV_jEbMO1pzyQ4udXquy08cUNzUfHLzwwvdJ4FLSQ-nq1oxaDEm4T6-5gG99s_iiztZv49o"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Cinema Hall A</span>
      <h3 className="font-headline-md text-white">Technical Precision</h3>
      </div>
      </div>

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Close-up of a professional editing suite featuring dual ultra-wide monitors displaying complex video editing software. Neon purple backlight illuminates the sleek mechanical keyboard and studio monitors. Cinematic lighting, sharp focus, deep shadows, professional color grading aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr89J80xTYTO-4wJoGaxweg3N7VpgVl0QCXYDo-rzg3ktyuB7IeloWmhfI5UgT09L4WEKsg-JctZcoegMtYBObyhoDU9z0GA1nNZsc-boZTnQU3HseLl8irvZa6JSJULeEfswJJAXhyntlW2pmyyfjHbn7RjN-HeUfoxfMxuF32wSXAo2CZSfwOWZcM0o-e9NpT_FZTWkoWPMsHg5UZJRiXATkaNPaQYzVgYPtFRfZBxEZpLIf-nMpuqYulgpVWn9x0Swy292jcqg"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Post-Production</span>
      <h3 className="font-headline-md text-white">The Edit Suite</h3>
      </div>
      </div>

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A wide shot of a modern design academy classroom with students engaged in creative discussion. Minimalist architecture with glass walls and floating desks. Large window showing a blurred urban sunset. Soft, warm natural lighting mixed with cool studio accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxC_BcUm9OXSUrKQTmzUub2g0N9hWxrHm-HwiM_9SBXHcyaP0f-4fSJLU4bSbznBJNFeEKk81sjJgPD6VOwAmWPlWD31S4XxuMzL6d23sqzqBJaaPa1mAC5dcKKgjxuime77RxqR5XSJ6Jym2ze88OdcDr8yg3sTh9OTA---mBCLbX9nlwGrqlQhwzG9u4uIS8cdw6t2WSR-43pbBVCxi44I7uUb-419BVB2XlPKargTO3GQ962BMC5c_fG25nv94T6Pzph1EKPJU"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Collaboration Zone</span>
      <h3 className="font-headline-md text-white">Inspired Space</h3>
      </div>
      </div>

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="An abstract macro shot of camera lenses and optical elements reflecting vibrant neon lights. Sharp details on the glass coatings, shallow depth of field, high-tech aesthetic, shimmering highlights of purple and electric blue. Hyper-realistic render, 8k resolution." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbbNCxR2_Hs-AvA1uyzfTc6WR8fTU6y280_Tgs24McBKsU_At3D_C7uam-bxZWG7g-cBetJLFmjuBdabQ00GKNL4F5ZgmCs7N-E9bw9FIVJTP1bReU27j14U-pmJ0fFH5PFkUJ9oJ3p_MT8gGADJ2j1j5eM04w8QcRIc3TZXH-VFNzT0rMpth1wfM2iw6Gzho9saYPJWVqTvdcko8YhcvwFXMJjL2JwKmloDGIcc15wI40awvp-884vwfz0pk0zPhpFH8PgZHDt1w"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Mastering Light</span>
      <h3 className="font-headline-md text-white">Optical Art</h3>
      </div>
      </div>

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A podcast recording setup with high-end microphones on adjustable arms, acoustic foam walls with integrated LED strips. Moody, low-key lighting with a central glow on the equipment. High-end professional broadcast environment, modern tech style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVTYI1g6NUksIGZWdeesTe3y-G_rQY8cWWQ1uHGP2V0_GH170NTspeXX9aOnU1W6y1Appa2KvhYtSXVlH6Lhtqu68yEE46ZBh1wzQ69I61NHrb8m0cM68HmaYDTYoZBXRAeEKSe4G80ylBPh1ePMR32cPN9Nn6_EcxKrqKabi8uKk_p6gOKV3ZIhNcWiHnth-G3285kK5M7tvWFftNuq7XIir6dJTEn9PPk9UxfeISByFhU9K3g226gD2-LYOipgCC2y919iJI5wQ"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Studio B</span>
      <h3 className="font-headline-md text-white">Audio Mastery</h3>
      </div>
      </div>

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Top-down shot of a digital artist's workspace with a large drawing tablet, various stylus pens, and a color palette displayed on screen. Vibrant digital paintings visible on the monitor. High-tech, creative, and colorful lighting setup. Sharp focus on the digital pen." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFMOPUdmj0hg4WO4d77jJLZJP_zVZf7J3Sowg7jPdTSnU_mBsZN48YurXQBmKoe-KcWH0T4ci43L2fTx8OP9lsH8ViIWIkdMS_XTAkF74-tAU6p0as0sgzpGBUpsMklJEl6Tth8Rix-wPMTIAvTWbnNlJXo2BG47j63FN9ou3GWl-VX9Q-W0dRlH8At-41NZPAxWfRZYlfeo2gTbeGqynKLN2rVkFyOf3r9Snx78LjCwsE5qo_TUz2TVCn1dGNtobpliPGwWDFnpQ"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Digital Art</span>
      <h3 className="font-headline-md text-white">Illustration Hub</h3>
      </div>
      </div>

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Interior view of a sleek contemporary lecture hall with stadium seating and massive LED screen. The screen shows a 3D animation tutorial. Soft ambient purple and blue lighting creating an immersive learning environment. Professional architectural photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQXSbmoC-u9JvInmU2Kmjcj3zqQ6LF7dLMWL2QhANV1AxqyMHPEEmwepGZIFUcYnduh0yVfaFxuK8w0vq7UqHzwzcC4HoWbFBpobRVXG7Dho_JKc-qAJtwtD5rVEsE6wchAzEi3Apta6dD40Ds2Q4tBY1hgSHvya9l7uwUT5p9WWrKJELDyNnk5Z5i-BXMqtWLIaxJJLbbSpvfGkOXYTxXowpOJd0c5rF0A1IxaK9WhTujiljiKhHdGPFkui8yZXvhbFosd206Hes"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Grand Theater</span>
      <h3 className="font-headline-md text-white">Immersive Learning</h3>
      </div>
      </div>

      <div className="masonry-item group relative overflow-hidden rounded-[20px] glass-card">
      <img className="w-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Portrait of a young creative professional holding a professional camera, standing in a blurred studio background with soft rim lighting. The lighting is dramatic and elegant, emphasizing the connection between the artist and their tool. Cinematic portraiture style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHgP0UGdQeVZS6h4SiRpmVoPS7RsRU0-xAHjhM9ZXH4ttmiP47GlK4F6hnTmvUIkaZx4pCt5nP7vjkVUFSWeOn2kFu76_0w5doQWd--OiEbLHmAdcLOsy5M5Z3nvjPp4_MFWfYYa9uT_6i-vIpnkPmmXFFj4YXP7rirpKv5gI5SkUA_ai4KyMvca2QYG06PFrpcIASiTNp8_Q5Ys7iOGRY87vQTZuMGI48ONbQ6wyFZvkHMGNhxRs6mtZAClBvs7DPIaubu2uO76s"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
      <span className="text-primary font-label-sm">Community</span>
      <h3 className="font-headline-md text-white">The Creators</h3>
      </div>
      </div>
      </div>
      </section>

      <section className="bg-surface-container-lowest py-32 overflow-hidden">
      <div className="px-margin-desktop max-w-container-max mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
      <div className="space-y-4">
      <span className="text-primary font-label-sm tracking-[0.2em] uppercase">Testimonials</span>
      <h2 className="font-display-lg text-display-lg font-bold">Student Success Stories</h2>
      <p className="font-nepali-body text-nepali-body text-on-surface-variant">विद्यार्थीहरूको सफलताका कथाहरू | Hearing from our global community.</p>
      </div>
      <div className="flex gap-4">
      <button className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-all text-primary" id="prevBtn">
      <span className="material-symbols-outlined">arrow_back</span>
      </button>
      <button className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-all text-primary" id="nextBtn">
      <span className="material-symbols-outlined">arrow_forward</span>
      </button>
      </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter transition-all duration-500 ease-in-out" id="testimonialContainer">

      <div className="glass-card p-8 rounded-[24px] flex flex-col h-full">
      <div className="flex items-center gap-4 mb-6">
      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
      <img className="w-full h-full object-cover" data-alt="Close-up studio portrait of Anjali, a young South Asian woman with a warm, confident smile. Professional lighting, soft bokeh background of a creative studio. High-end lifestyle photography, 8k, natural skin tones, elegant styling." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDi0BAC2GRrbiES-2OUWs70X9B1RIh982HOfY2XrG4aCRGcDieIU6z3VAUW6GvXxx7S-mo-QN9JJgsyS_lounJ5lx4RgijygKD7_ao-tOlhL-c2T1UUj7Iu6U1G6Hd_j5NCmMh8tXaLo_usSALrADZQrNjdg9eciW-ObkbCB48hNqANk3LOQjiaewl9t7pRKrIfavz6L-9IPPpnejWyGG1zZNDzJNJESBTONLRiZ2KW0bhy3rc8P2lgwL8bZbT3ST3HgRyf7cg6SRE"/>
      </div>
      <div>
      <h4 className="font-headline-md text-white">Anjali K.</h4>
      <p className="text-primary font-label-sm uppercase tracking-wide">Motion Designer</p>
      </div>
      </div>
      <div className="relative mb-6">
      <span className="material-symbols-outlined text-primary-container/40 absolute -top-4 -left-2 text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>format_quote</span>
      <p className="font-body-lg text-body-lg text-on-surface italic relative z-10 leading-relaxed">
                                      "Lumina transformed my approach to motion graphics. The hands-on mentoring and high-end equipment gave me the confidence to land my first international client within months."
                                  </p>
      </div>
      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
      <div className="flex text-tertiary">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      <span className="font-label-sm text-on-surface-variant">Batch of '23</span>
      </div>
      </div>

      <div className="glass-card p-8 rounded-[24px] flex flex-col h-full">
      <div className="flex items-center gap-4 mb-6">
      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
      <img className="w-full h-full object-cover" data-alt="Professional portrait of Rohan, a young Nepali man with creative glasses, looking thoughtfully at the camera. He is wearing a stylish dark blazer. Behind him, soft lighting illuminates a high-tech studio environment. 8k resolution, crisp detail, cinematic color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmV13YIVLgsSIY8kcNL89mLm4NNKycqpOmLKDGbrtme2pDFm9kv5BctpFEJoHBemSe-eJBjdrKevzjjUBxN9eW6OcgYD8cJzp2MjgWsLlQzLjbSvJAj5P_nfUBmu2ynU20rg1PSYIVw35mO0zqTF97gcJXrZQzIqh9QYmDG_ZXUwQYtUPkMLIbgzFc72HzyoWaEVOcp3N53lSmbR8Vj9Z597vu1-iuIsuWSqFMZBD8PMcuMmuMtevkAJugN4aG-TUFUf4sf81SvbE"/>
      </div>
      <div>
      <h4 className="font-headline-md text-white">Rohan M.</h4>
      <p className="text-primary font-label-sm uppercase tracking-wide">Cinematographer</p>
      </div>
      </div>
      <div className="relative mb-6">
      <span className="material-symbols-outlined text-primary-container/40 absolute -top-4 -left-2 text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>format_quote</span>
      <p className="font-body-lg text-body-lg text-on-surface italic relative z-10 leading-relaxed">
                                      "The technical depth here is unmatched. Learning the nuances of ARRI lighting and RED workflow in a local setting was a game-changer for my career in Kathmandu's film industry."
                                  </p>
      </div>
      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
      <div className="flex text-tertiary">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      <span className="font-label-sm text-on-surface-variant">Batch of '22</span>
      </div>
      </div>

      <div className="glass-card p-8 rounded-[24px] flex flex-col h-full">
      <div className="flex items-center gap-4 mb-6">
      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
      <img className="w-full h-full object-cover" data-alt="A portrait of Priya, a stylish woman with a modern haircut, smiling brightly. She is holding a digital tablet. The background features a blurred vibrant digital art installation with glows of pink and purple. High-key lighting, professional photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh2lm4eQ7b_o706qVLLKmB1Fsdu1r9TanDUaN0ZgPskDqeIXggTgP0wbGoDWPAzm0HRnWt_hNSiBXVp-XLY5x9eOZtWvK47gK99K_MJhwuy3miac4qVKg-YHTD1HRTUgSnD52lznTmh-co6TCC6KqZZjzyvjQzhFNwbca-Ae1InExTWZhJUKHOsAPvaxj5Nk52YMjYMKl4HpFVHabEW2DVcUK8oIgNL4rx7ABxfev6WsNx0FEBCIZ2fVc9xWh3v3bJRjZnaWIGLig"/>
      </div>
      <div>
      <h4 className="font-headline-md text-white">Priya S.</h4>
      <p className="text-primary font-label-sm uppercase tracking-wide">UI/UX Designer</p>
      </div>
      </div>
      <div className="relative mb-6">
      <span className="material-symbols-outlined text-primary-container/40 absolute -top-4 -left-2 text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>format_quote</span>
      <p className="font-body-lg text-body-lg text-on-surface italic relative z-10 leading-relaxed">
                                      "Designing for human experience requires both empathy and technical skill. Lumina provided the perfect blend of both. I am now leading design at a major tech firm."
                                  </p>
      </div>
      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
      <div className="flex text-tertiary">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      <span className="font-label-sm text-on-surface-variant">Batch of '23</span>
      </div>
      </div>
      </div>
      </div>
      </section>

      <section className="py-32 px-margin-desktop relative overflow-hidden">
      <div className="max-w-container-max mx-auto glass-card p-16 rounded-[40px] text-center space-y-8 relative z-10">
      <h2 className="font-display-lg text-display-lg font-bold">Ready to Start Your Journey?</h2>
      <p className="font-nepali-body text-nepali-body text-on-surface-variant max-w-xl mx-auto">हाम्रो आगामी सत्रका लागि आजै सिट सुरक्षित गर्नुहोस्। <br/> Secure your spot for the upcoming cohort and redefine your creative potential.</p>
      <div className="flex flex-col md:flex-row gap-4 justify-center items-center pt-4">
      <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-body-lg hover:shadow-[0_0_20px_rgba(197,192,255,0.4)] hover:scale-105 transition-all">Enroll Now</button>
      <button className="px-10 py-4 rounded-full font-bold text-body-lg border border-white/20 hover:bg-white/5 transition-all">Schedule a Tour</button>
      </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] -z-10 rounded-full"></div>
      </section>
      </main>

      <footer className="w-full py-20 bg-surface-container-lowest border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">
      <div className="space-y-6">
      <div className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Lumina Academy</div>
      <p className="text-on-surface-variant font-body-md text-body-md">Empowering the next generation of digital artists with high-end technical training and creative mastery.</p>
      </div>
      <div className="space-y-4">
      <h4 className="text-primary font-bold">{t.quickLinks}</h4>
      <ul className="space-y-2">
      <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="/">{t.home}</Link></li>
      <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="/programs">{t.programs}</Link></li>
      <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="/gallery">{t.gallery}</Link></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Careers</a></li>
      </ul>
      </div>
      <div className="space-y-4">
      <h4 className="text-primary font-bold">{t.legal}</h4>
      <ul className="space-y-2">
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Privacy Policy</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Terms of Service</a></li>
      <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Cookie Policy</a></li>
      </ul>
      </div>
      <div className="space-y-6">
      <h4 className="text-primary font-bold">{t.newsletter}</h4>
      <p className="text-on-surface-variant font-body-md">Get the latest creative insights directly to your inbox.</p>
      <div className="flex gap-2">
      <input className="bg-surface-container border-0 rounded-lg focus:ring-2 focus:ring-primary text-on-surface w-full p-3" placeholder="Email Address" type="email"/>
      <button className="bg-primary text-on-primary p-3 rounded-lg"><span className="material-symbols-outlined">send</span></button>
      </div>
      </div>
      </div>
      <div className="mt-20 border-t border-white/5 pt-8 text-center text-on-surface-variant font-body-md px-margin-desktop">
                  © 2024 Lumina Academy. All rights reserved.
              </div>
      </footer>
    </>
  );
}
