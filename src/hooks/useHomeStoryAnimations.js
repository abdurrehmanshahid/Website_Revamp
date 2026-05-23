import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHomeStoryAnimations(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.set(".reveal-up", { autoAlpha: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 48 });

      if (prefersReduced) return;

      gsap.to(".rain-line", {
        y: "118vh",
        duration: 1.05,
        ease: "none",
        repeat: -1,
        stagger: { each: 0.018, from: "random" },
      });

      gsap.to(".particle", {
        y: -32,
        x: 18,
        opacity: 0.75,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.08,
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px)", () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: ".cinematic-hero",
            start: "top top",
            end: "+=260%",
            scrub: 1.1,
            pin: true,
          },
        })
          .fromTo(".hero-camera", { yPercent: 12, scale: 1.1 }, { yPercent: -16, scale: 1, ease: "none" }, 0)
          .fromTo(".hero-feet", { y: 0, opacity: 1 }, { y: -120, opacity: 0.12, ease: "none" }, 0.05)
          .fromTo(".hero-face", { y: 90, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out" }, 0.24)
          .fromTo(".hero-destination", { xPercent: 18, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "power2.out" }, 0.48);

        gsap.timeline({
          scrollTrigger: {
            trigger: ".campus-discovery",
            start: "top top",
            end: "+=190%",
            scrub: 1,
            pin: true,
          },
        })
          .fromTo(".campus-image", { scale: 1.18, xPercent: 8 }, { scale: 1, xPercent: -5, ease: "none" }, 0)
          .fromTo(".campus-sign", { opacity: 0.25, filter: "brightness(0.55)" }, { opacity: 1, filter: "brightness(1.35)", ease: "power2.out" }, 0.24)
          .fromTo(".circuit-line", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, stagger: 0.12, ease: "power1.out" }, 0.35)
          .fromTo(".people-silhouette", { y: 36, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.16, ease: "power2.out" }, 0.52);

        gsap.timeline({
          scrollTrigger: {
            trigger: ".track-selector",
            start: "top top",
            end: "+=130%",
            scrub: 0.8,
            pin: true,
          },
        })
          .fromTo(".track-panel", { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, ease: "power3.out" }, 0)
          .fromTo(".floating-ui", { y: 44, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, ease: "power2.out" }, 0.2);

        gsap.timeline({
          scrollTrigger: {
            trigger: ".pipeline-intro",
            start: "top center",
            end: "+=90%",
            scrub: 0.8,
          },
        })
          .fromTo(".pipeline-line-fill", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
          .fromTo(".pipeline-node", { scale: 0.78, opacity: 0.35 }, { scale: 1, opacity: 1, stagger: 0.2, ease: "back.out(1.7)" }, 0.08);
      });

      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
      });

      gsap.utils.toArray(".pipeline-stage").forEach((stage) => {
        const image = stage.querySelector(".stage-art");
        const checks = stage.querySelectorAll(".stage-check");
        const dashboard = stage.querySelectorAll(".dashboard-chip");

        gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 68%",
            end: "bottom 54%",
            scrub: 0.65,
          },
        })
          .fromTo(image, { scale: 1.12, opacity: 0.62 }, { scale: 1, opacity: 1, ease: "none" }, 0)
          .fromTo(checks, { x: -22, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08, ease: "power2.out" }, 0.08)
          .fromTo(dashboard, { y: 22, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, ease: "power2.out" }, 0.18);
      });

      gsap.fromTo(".final-circuit", { strokeDashoffset: 360 }, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: { trigger: ".final-cta", start: "top 70%" },
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef]);
}
