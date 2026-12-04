import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

// Animações de scroll do site (GSAP + ScrollTrigger).
//
// Como usar na marcação:
// - data-reveal              → o elemento sobe e aparece quando entra na tela.
// - data-reveal-stagger      → os filhos diretos aparecem um após o outro.
// - data-parallax            → imagem de fundo com leve parallax (ex.: hero).
// - data-hscroll / data-hscroll-viewport / data-hscroll-track / data-hscroll-progress
//                            → seção fixada em que o scroll vertical move os cards na horizontal.
//
// Quem pediu "reduzir movimento" no sistema não vê nenhuma animação: o conteúdo aparece
// direto e a faixa horizontal vira um carrossel comum, de arrastar.

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // Evita recalcular tudo quando a barra de endereço do celular aparece/some.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export function useScrollAnimations(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      document.documentElement.classList.add("anim-ready");

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const ease = "power3.out";

        gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 40 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]", root).forEach((group) => {
          gsap.fromTo(
            group.children,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease,
              stagger: 0.12,
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((img) => {
          const section = img.parentElement ?? img;
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.12,
              ease: "none",
              scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-hscroll]", root).forEach((section) => {
          const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
          const viewport = section.querySelector<HTMLElement>("[data-hscroll-viewport]");
          if (!track || !viewport) return;
          const progress = section.querySelector<HTMLElement>("[data-hscroll-progress]");
          const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

          // Sem animação, a faixa é um carrossel de arrastar; com GSAP, quem move é o scroll.
          gsap.set(viewport, { overflow: "hidden", scrollSnapType: "none" });
          viewport.scrollLeft = 0;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          tl.to(track, { x: () => -distance(), ease: "none" }, 0);
          if (progress) tl.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        });
      });

      // As imagens podem mudar a altura das seções depois do carregamento.
      const refresh = () => ScrollTrigger.refresh();
      const imgs = Array.from(root.querySelectorAll("img")).filter((img) => !img.complete);
      imgs.forEach((img) => img.addEventListener("load", refresh, { once: true }));

      return () => {
        imgs.forEach((img) => img.removeEventListener("load", refresh));
        mm.revert();
      };
    },
    { scope },
  );
}
