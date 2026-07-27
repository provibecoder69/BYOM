"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "../components/LanguageToggle";

export default function VideoLibraryPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = "Video Library | Lumina Academy";
  }, []);

  useEffect(() => {

    // Smooth horizontal wheel scroll for rows
    const rows = document.querySelectorAll(".row-hover-trigger");
    const wheelHandlers = [];
    rows.forEach((row) => {
      const container = row.querySelector(".overflow-x-auto");
      if (!container) return;
      const handler = (evt) => {
        evt.preventDefault();
        container.scrollLeft += evt.deltaY;
      };
      container.addEventListener("wheel", handler, { passive: false });
      wheelHandlers.push([container, handler]);
    });

    // Sticky header opacity on scroll
    const header = document.querySelector("header");
    const onScroll = () => {
      if (!header) return;
      if (window.scrollY > 50) {
        header.classList.add("bg-background/90", "shadow-xl");
      } else {
        header.classList.remove("bg-background/90", "shadow-xl");
      }
    };
    window.addEventListener("scroll", onScroll);

    return () => {
      wheelHandlers.forEach(([container, handler]) => container.removeEventListener("wheel", handler));
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-background/70 backdrop-blur-lg border-b border-white/10 shadow-sm">
      <nav className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
      <div className="flex items-center gap-12">
      <a className="font-display-lg text-display-lg font-bold text-primary" href="#">Lumina Academy</a>
      <div className="hidden md:flex items-center gap-8">
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-3 py-1 rounded-lg" href="/">{t.home}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-3 py-1 rounded-lg" href="/programs">{t.programs}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-3 py-1 rounded-lg" href="/book-seat">{t.booking}</Link>
      <Link className="text-primary border-b-2 border-primary pb-1 transition-all duration-300" href="/video-library">{t.videos}</Link>
      <Link className="text-on-surface-variant hover:text-on-surface transition-colors hover:scale-105 hover:bg-white/5 px-3 py-1 rounded-lg" href="/gallery">{t.gallery}</Link>
      </div>
      </div>
      <div className="flex items-center gap-6">
      <LanguageToggle className="text-on-surface-variant font-label-sm text-label-sm" />
      <Link href="/login"><button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-bold transition-all duration-300 hover:scale-105 active:scale-95">{t.login}</button></Link>
      </div>
      </nav>
      </header>
      <main className="min-h-screen">

      <section className="relative h-[819px] w-full overflow-hidden mb-12">
      <div className="absolute inset-0 z-0">
      <div className="w-full h-full bg-cover bg-center" data-alt="A cinematic wide shot of a futuristic digital media editing studio with neon purple and deep slate accents. High-end professional cameras and multiple monitors display glowing timeline interfaces. Soft volumetric lighting creates an atmosphere of focused creative energy. The style is ultra-modern and premium, matching a masterclass aesthetic." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDV9tHN8gN5MGoaf7QZZqrljvqsNWVPqRoigsos2N4uApGUhV8bynH2fLMAnqMv6g9JVkRzoy63vECR45bdxc2EF3K_N5xV1wukmL2myD5uT1GpxxBbXbziTgXr-Amt97L1EoOQpiJtRAVeW9WWdzEfUrzrU6y_n-_SG3mMdACjZ8ut9pQsXFovdl7J_9VbKewvohJe905mHQokCtKdRp7XaWkQxeE8zSmNuUpfVMIKIz-10g2rulNnZKZZZW9NNOXc8GR52OPBfcw')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
      </div>
      <div className="relative z-10 h-full flex flex-col justify-center px-margin-desktop max-w-container-max mx-auto">
      <div className="max-w-2xl space-y-6">
      <span className="inline-block px-4 py-1 rounded-full bg-primary-container/20 text-primary border border-primary/30 font-label-sm text-label-sm backdrop-blur-sm">FEATURED MASTERCLASS</span>
      <h1 className="font-display-lg text-display-lg font-extrabold leading-tight tracking-tighter">Cinematic Color Grading for Digital Storytellers</h1>
      <p className="text-on-surface-variant font-body-lg text-body-lg">Unlock the secrets of industry-standard color theory. Learn how to evoke deep emotional responses through professional LUT manipulation and RAW workflow optimization.</p>
      <div className="flex items-center gap-4 pt-4">
      <button className="flex items-center gap-2 bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-container/90 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>play_arrow</span>
                                  Resume Course
                              </button>
      <button className="flex items-center gap-2 glass-card px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95">
      <span className="material-symbols-outlined">info</span>
                                  View Details
                              </button>
      </div>
      <div className="flex items-center gap-4 text-on-surface-variant mt-8">
      <div className="flex -space-x-3">
      <div className="w-10 h-10 rounded-full border-2 border-background bg-surface-container-high flex items-center justify-center text-xs font-bold">JD</div>
      <div className="w-10 h-10 rounded-full border-2 border-background bg-surface-container-high flex items-center justify-center text-xs font-bold">AK</div>
      <div className="w-10 h-10 rounded-full border-2 border-background bg-surface-container-high flex items-center justify-center text-xs font-bold">LS</div>
      </div>
      <span className="font-label-sm text-label-sm">Joined by 2,400+ students this week</span>
      </div>
      </div>
      </div>
      </section>

      <div className="space-y-16 pb-20">

      <section className="px-margin-desktop max-w-container-max mx-auto group row-hover-trigger">
      <div className="flex justify-between items-end mb-6">
      <h2 className="font-headline-md text-headline-md font-bold border-l-4 border-primary pl-4">Continue Watching</h2>
      <a className="text-primary hover:underline font-label-sm text-label-sm flex items-center gap-1" href="#">
                              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </a>
      </div>
      <div className="relative overflow-hidden">
      <div className="flex gap-gutter overflow-x-auto no-scrollbar pb-4 -mx-2 px-2 scroll-smooth" id="scroll-row-1">

      <div className="flex-none w-[350px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 shadow-xl border border-white/5">
      <img className="w-full h-full object-cover" data-alt="A close-up shot of a professional video editing timeline on a high-resolution screen. Vibrant purple and blue waveforms and color correction wheels are visible in a darkened room with soft ambient lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUzBTXAFiPCP0iP0eOopfGjA6KPVhKFaaVSAWKCCUmJ6ukIfADRqgKLgULzpeiXV9iLonAo24kcqifHkqoYilEnh5fHaar-lYSt5t0K-HntAwnfLGtgZccyjQ6MwzgFxcplRqbCdZWzb-7FUzYGvTF1zgCG97Lgyfg_lAB23ugUBooQtPa1NbhE9MuXVfG9NbNJI9SH8jRy50vaoUT0sUkYMjD1YXeBCi6R4GKAluC0-AQFmxV41VrtJgqJj6g8Q5Xfqk8OkXf6Jw"/>
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
      <span className="material-symbols-outlined text-5xl text-white">play_circle</span>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-container-highest">
      <div className="h-full bg-primary-container w-3/4"></div>
      </div>
      </div>
      <h3 className="font-bold text-on-surface group-hover/card:text-primary transition-colors">Advanced Node Systems in DaVinci Resolve</h3>
      <p className="text-sm text-on-surface-variant">12 mins remaining • Module 4</p>
      </div>

      <div className="flex-none w-[350px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 shadow-xl border border-white/5">
      <img className="w-full h-full object-cover" data-alt="A professional lighting setup in a studio with a high-end cinema camera on a gimbal. The background has textured acoustic panels and cinematic blue accent lighting. The image captures the technical precision of a professional production set." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_M4326GMLg1g8HhlyCElpTqz-V-_lUKOcRHDrr5pPDmNcZsZCIBACNvcfi1a5mPuvOgxkfOHHPVRLaAiSLk2Z-41gPpkLy5-i-lUzosb34PhSiWmqmNzLtf-RiZpv2bKb7Te_j_JvYXoBNWtt3C-GujBr0it1qpfxLU5zH6XZqFmlxFMakESZADKhDHDl1KIZy8cAIovhuMFFT8K8lRhCP-yp8wNlWa_0tGhPfjRUA2Kvz0lkBz2SVHCZ_kk-KEecnxwsxmzVPjg"/>
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
      <span className="material-symbols-outlined text-5xl text-white">play_circle</span>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-container-highest">
      <div className="h-full bg-primary-container w-1/2"></div>
      </div>
      </div>
      <h3 className="font-bold text-on-surface group-hover/card:text-primary transition-colors">Three-Point Lighting Techniques</h3>
      <p className="text-sm text-on-surface-variant">45 mins remaining • Module 2</p>
      </div>

      <div className="flex-none w-[350px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 shadow-xl border border-white/5">
      <img className="w-full h-full object-cover" data-alt="A wide-angle landscape shot through a high-end anamorphic lens, showing beautiful lens flares and a cinematic widescreen aspect ratio. The lighting is golden hour, warm and atmospheric, demonstrating professional cinematography style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2CI4bJTIKeKt1qDGPo_cfl0x4zzrEsznXFKKzu_2tTGpFMpumHaAH0CAS4aBUEx00PVQmj1W_kreTtnbB6CDp2fSScaZnkp4zwI_O44gUYjDAvX4zcBraXlKpF-301NpF3gGdCldHxAzxTdtd8Rqd9gBI68PEiscxTiRQLYRjSqMhBk9k-514vK-Bkz1qRr7rR8nZWi2mFlK41rrg9TehFf0zv7cTAxOmb3HFfRqcL8hdQNKa3eAVf-NWbsMPqsXSsNbOUUg4HjM"/>
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
      <span className="material-symbols-outlined text-5xl text-white">play_circle</span>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-container-highest">
      <div className="h-full bg-primary-container w-1/5"></div>
      </div>
      </div>
      <h3 className="font-bold text-on-surface group-hover/card:text-primary transition-colors">Composition &amp; Anamorphic Storytelling</h3>
      <p className="text-sm text-on-surface-variant">1h 10m remaining • Module 1</p>
      </div>

      <div className="flex-none w-[350px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 shadow-xl border border-white/5">
      <img className="w-full h-full object-cover" data-alt="A high-tech digital mixing board in a sound-dampened recording studio. Glowing faders and green/red LED meters create a technical yet creative vibe. The focus is on the precision of sound design equipment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuALWQgo3rQk-uH0uHQIZCKZfjtgFb_G8MzJI9NPsNs5n2pOFTqRG3y7i7AWN1HI0LmFnHDYlD6Rvzmx_cntaphterDroJSiX6EHARZx4pt1xZS_JRkfA4g6tinBWGkzQqfRw0gI844dwSGHbt7IycCESOJumkGfE1C28MGzwjjBhQhkH1WVn-zATJbLI6jhat5zUHCCsenSe2cwtHBgIkQkP6GHyT258n4nDHLkqtiVu7DvkaDcclbHFXoPBEDqeaism6LViG2yzZs"/>
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
      <span className="material-symbols-outlined text-5xl text-white">play_circle</span>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-container-highest">
      <div className="h-full bg-primary-container w-2/3"></div>
      </div>
      </div>
      <h3 className="font-bold text-on-surface group-hover/card:text-primary transition-colors">Sound Design for Emotional Impact</h3>
      <p className="text-sm text-on-surface-variant">18 mins remaining • Module 5</p>
      </div>
      </div>
      </div>
      </section>

      <section className="px-margin-desktop max-w-container-max mx-auto group row-hover-trigger">
      <div className="flex justify-between items-end mb-6">
      <h2 className="font-headline-md text-headline-md font-bold border-l-4 border-primary pl-4">Video Editing Masterclass</h2>
      <a className="text-primary hover:underline font-label-sm text-label-sm flex items-center gap-1" href="#">
                              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </a>
      </div>
      <div className="relative">
      <div className="flex gap-gutter overflow-x-auto no-scrollbar pb-4 -mx-2 px-2 scroll-smooth">

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A stylized digital illustration of complex video editing layers and transition effects. Neon gradients of purple and pink represent creative energy and motion. Modern professional aesthetic with sharp details." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUOdYfVkncpCWrfOdE9puA_0TuzJNbMYtQyBvsT23Djn71Es1ntG3LV3Gw4d6LoD1KaDntqyN1qXjkMd_hCmM6zdJKd7ObksMGu5pSdr1IGVxmjUbauFh7KXGwimTC8RQ5ANynfB595meQDtwhVW6GwSFq4P7E3XwqNujO50mXAP78A4sxazQfMvcN0jeU97fPBwA9_4QUYT18hH0xzL2fSH-GVm2hh8B6TmbHMv3e5MLqK_fnBsSkCyCUW1VNbBZAG_zmTOFO8Is"/>
      <div className="absolute top-2 right-2 px-2 py-1 glass-card rounded-md text-[10px] font-bold">12:45</div>
      </div>
      <h3 className="font-bold text-sm text-on-surface">The Psychology of the Cut</h3>
      <p className="text-xs text-on-surface-variant">Lumina Original</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A collection of professional storage drives and high-speed data cables on a clean workspace. The lighting is cool and tech-oriented, emphasizing the importance of data management in video production." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAW_QN-Pnf8ZUlSLDTXa8g9SJiF1HPQCeY9qTIkDkZd30Lr2BpXySyTOic7LfOTweF2x4n85RgVVURaIfUHSLHI3N_vsLoVv8y12x1vNJb4j_b_ECAm5ae74u_XxYCpBvkcw9wRzNhap_toNpRO67rZ25SacgNlq4VWieeuk07oyN9_SzIHF4E9skAo3AZnTIY99E0e9ffJCab1_q3HtJQWrdiTbaf6WWNe1bm_H-rKr-Pq03sFLadFDfpkYqCOfQSAHDUaxfHa8k"/>
      <div className="absolute top-2 right-2 px-2 py-1 glass-card rounded-md text-[10px] font-bold">24:10</div>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Efficient Proxy Workflows</h3>
      <p className="text-xs text-on-surface-variant">Lumina Original</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="Dynamic motion graphics shown on a screen, with colorful fluid shapes and smooth transitions. The overall look is professional and energetic, showcasing modern design trends." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjpzwsOsrma8CXTlj3Q2sD2JAO1GCgnqlGnDuwi_8zG_ng7NTcQAalomBHTeLRBst0jljio4ou2Hqh577cBvpVFrhxqFxMEJYtTBoLytPm-23-Bq7mRDrBf86C4RQ5DTig2JDx9NEYgDVbwpZU8F1zuj-Y_VorIiQepjc22u9sYoCwJZNDIYJIOctgoA0Qf0DFVXLqt_msAdmmyG_mkgA4VQfiWKzacqTrS9Usk8i1h3fJxk5DTcEih0XMVXCXiCbX7lqv9X_kktA"/>
      <div className="absolute top-2 right-2 px-2 py-1 glass-card rounded-md text-[10px] font-bold">18:30</div>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Motion Design Essentials</h3>
      <p className="text-xs text-on-surface-variant">Lumina Original</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A professional studio microphone with a pop filter in a dark booth. Soft red 'recording' light in the background. High-quality professional audio recording atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSfU0mUZLi-eSZylv1C1zFUjXg-hRHwFmCR29zQlGyM8daVwwICtrZolsBFI9BpTuFK3ZqCAV10IaniaKaUA7dT5-s36azP6Mr7RcumrTdhsx7Uow0gcQGKN6a-0oC8eTIPGJzToavwGgfogO6VwuONbvcCPqVzfN1PDDiYr3mAEPiaSjX_r8TAxXApMmRGCNQV4ijwl4mtxjjhuCKrrshwzE6OhNDUW0mU3dCepaXyYr0_beLcd6JtRG3_YkZu4Gcdvy_Gj4crdA"/>
      <div className="absolute top-2 right-2 px-2 py-1 glass-card rounded-md text-[10px] font-bold">32:00</div>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Pro Voiceover Recording</h3>
      <p className="text-xs text-on-surface-variant">Lumina Original</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A stylized view of a high-speed SSD and lightning bolt icons, representing data speed. Abstract tech aesthetic with deep blues and bright whites." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwC8zn460mpkUlqB2X3eNDCo6OQO_Peala_uFC0pgYm3eTqYq-bRKqX4pU7BE8AerDuDOBCUa96jSjOQzvMXhgS7vdFf5vZqjS4hMug0bfIkq-T5LLntSFWHg576VACXnPsXs_ebdGcwDw5JqZrlUuAKdrN616j6j3wn4IrE_TNzwA6j-4PSSDUwNIamHVF0RX_ZfgvU43CIwIP-DQb_vtGM2115eJLDH9UiZ8QZkTtPqga1tG8Kx8RsHIJ2lcj1YaBI24b1FoiEA"/>
      <div className="absolute top-2 right-2 px-2 py-1 glass-card rounded-md text-[10px] font-bold">15:15</div>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Hardware Optimization</h3>
      <p className="text-xs text-on-surface-variant">Lumina Original</p>
      </div>
      </div>
      </div>
      </section>

      <section className="px-margin-desktop max-w-container-max mx-auto group row-hover-trigger">
      <div className="flex justify-between items-end mb-6">
      <h2 className="font-headline-md text-headline-md font-bold border-l-4 border-primary pl-4">YouTube Growth</h2>
      <a className="text-primary hover:underline font-label-sm text-label-sm flex items-center gap-1" href="#">
                              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </a>
      </div>
      <div className="relative">
      <div className="flex gap-gutter overflow-x-auto no-scrollbar pb-4 -mx-2 px-2 scroll-smooth">

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A montage of eye-catching YouTube thumbnails with high contrast, bold text, and expressive faces. The image demonstrates the art of click-through rate optimization in a professional digital marketing context." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW4kehgdGpVYJBu3G3ansjdPeLcvmXuvgxcn0fGZIEdn8Zy0SwLO8dWPoIj7-ktZDUwlrJrGnvt2hzL3T81XfL6Ej0RGdHqElaGNRzo3RqQf6ag6UXq7diRNT_SLvZdGFve5tpwQgGOWZnNkEZavmcwU3Ecx_gmV6ifpdjtwjRnl8VWcisFZDlTxQN_ckzJQffGxQwHJhHl7S5MGEVgeMZyffvPO7ngjP5WVLU3_pcr4aStDnwLh1vCgP9RTrjxyar7xVvDeaUyR0"/>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Thumbnail Masterclass</h3>
      <p className="text-xs text-on-surface-variant">Marketing Series</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A screen displaying complex analytics charts with rising green arrows and growth metrics. Clean, minimalist data visualization in a high-tech interface style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9OAZ-A9TFi-zxy4qbhK3hlNQ1WP5Lm4yuEqkVeHhpiQGsT-ar0ADeEkoI0N71SklZvnAjmkZyxSyfAWRy8mVBSS8DZ8oZR1OzFoXsa4uuvgVSIiFyJJR6Dw4zC3fR4CaqHufZkDJO_gDv3qoJi1pruAY3QWiMkcsfTNtljyplrGSwOvPYhFCBCrPZry1YFl3ZUNg9Lrkypm_14Vsw7i8cwvdOmDvD0wh_-iTaOF2JygEemenndE5Jqo24-8ah4lQQ7_1EhOzq5bg"/>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Algorithm Secrets 2024</h3>
      <p className="text-xs text-on-surface-variant">Marketing Series</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A diverse group of creators collaborating in a modern co-working space with cameras and laptops. The atmosphere is vibrant, social, and professional." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPAOKCRH3DD-R-zE3xXyIiEfCb8FD9ucNgMOeqizy7D-9u12SRz9Tq6DAwUrI4bsNE9ZIJD6wfz25xf5Gk5w2LnYRlW3umZiy52bRD7_-h9_p2tzFZJWh1MiiseL7lP3gX4Ay5lN2DjKTKLjkL9V016ULnQe9tKdYN6xxihTTt9xKV6sIFXJOWER-Z4i5USE14lp6oyKIByo6ImBM4xcVpFsBn0PgbbY67guI7juAb6KJryeTpTjLQE7F7IffmkdNzg4xXFAzLitM"/>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Community Building</h3>
      <p className="text-xs text-on-surface-variant">Social Strategy</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="Various monetization icons like dollar signs, memberships, and sponsorship logos arranged in a professional grid. Clean iconographic style with professional colors." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPJwAYlbl1gXkAQaa5tZwr4AULNQk5hvWb2dmem8UYQl5VD25ODqgfqPfT7K0weDjc06xY-wXxJVJVLSaOEiygarpeutXuzINAjJVP2StzN4YKBr9UFrpzlynEwlwP0Yvrw4n17q564lzMXj-hdxcZ7en8aXeo7SpB1VjROf8QfRCqjBkSK1N8XG8JTgr6hIuiu4XN1mkHUSNdKVjbvc4ta5baXLXoish5D3KXOcebVCNvPFRYaNxg5nZCgqKIs_QRQx6cHKG-6Gs"/>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Revenue Diversification</h3>
      <p className="text-xs text-on-surface-variant">Business Series</p>
      </div>

      <div className="flex-none w-[280px] group/card cursor-pointer transform transition-all duration-300 hover:scale-105">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-white/10">
      <img className="w-full h-full object-cover" data-alt="A sleek black smartphone showing a video script and a recording interface. The background is a soft-focus studio environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeOMgu9ANjcllnicVJ0yn9sd3_SLYJG8U1Fvyrkm2fsf-IqLplGgZIdbptCYauc3HYv4pFAsmSCCQxI0F5CyqMNaZfYPocvqApyWzdRaTspF3dIqlVLvYSctTKsTWDtxC_YsIw0VW8Zrao3TPlvhJ13fEjCNPCk2gSSbJB1wHqirm4zcm_ddGl2U1N_8HlRI-F4g5k00ecgH2MU4X7Fm5PpJ823FVH9iDZy04AwD8km0lHZzeX0J8LSQLRE5EatWnpAdSzaiBEUSE"/>
      </div>
      <h3 className="font-bold text-sm text-on-surface">Scripting for Retention</h3>
      <p className="text-xs text-on-surface-variant">Creative Writing</p>
      </div>
      </div>
      </div>
      </section>
      </div>
      </main>

      <footer className="w-full py-20 bg-surface-container-lowest border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-container-max mx-auto">
      <div className="space-y-6">
      <a className="font-display-lg-mobile text-display-lg-mobile font-bold text-primary" href="#">Lumina Academy</a>
      <p className="text-on-surface-variant">Empowering the next generation of digital creators with world-class technical artistry.</p>
      <div className="flex gap-4">
      <a className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined text-xl">share</span>
      </a>
      <a className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:text-primary transition-colors" href="#">
      <span className="material-symbols-outlined text-xl">camera</span>
      </a>
      </div>
      </div>
      <div>
      <h4 className="text-primary font-bold mb-6">{t.quickLinks}</h4>
      <ul className="space-y-4 text-on-surface-variant">
      <li><a className="hover:text-primary transition-colors" href="#">Browse Library</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Mentor Program</a></li>
      <li><Link className="hover:text-primary transition-colors" href="/gallery">{t.studentGallery}</Link></li>
      <li><a className="hover:text-primary transition-colors" href="#">Equipment Guide</a></li>
      </ul>
      </div>
      <div>
      <h4 className="text-primary font-bold mb-6">{t.legal}</h4>
      <ul className="space-y-4 text-on-surface-variant">
      <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Refund Policy</a></li>
      <li><a className="hover:text-primary transition-colors" href="#">Cookie Settings</a></li>
      </ul>
      </div>
      <div>
      <h4 className="text-primary font-bold mb-6">{t.newsletter}</h4>
      <p className="text-on-surface-variant mb-4">Get the latest tips and course updates directly in your inbox.</p>
      <div className="relative">
      <input className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary-container" placeholder="your@email.com" type="email"/>
      <button className="absolute right-2 top-1.5 bg-primary-container text-on-primary-container p-1.5 rounded-lg">
      <span className="material-symbols-outlined">send</span>
      </button>
      </div>
      </div>
      </div>
      <div className="mt-20 text-center text-on-surface-variant font-label-sm text-label-sm border-t border-white/5 pt-10">
                  © 2024 Lumina Academy. All rights reserved.
              </div>
      </footer>
    </>
  );
}
