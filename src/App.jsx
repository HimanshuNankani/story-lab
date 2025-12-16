import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./App.css";
import Scene3D from "./components/Scene3D";
import SceneAnimator from "./components/SceneAnimator";

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const progress = useRef(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".intro h1", {
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.fromTo(
        ".intro-text",
        { opacity: 0, scale: 0.15 },
        {
          opacity: 1,
          scale: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".intro",
            start: "top bottom", // animation starts when intro enters viewport
            end: "bottom top", // animation ends as intro leaves viewport
            scrub: 1.5,
          },
        }
      );
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".scene",
          start: "top top",
          end: "+=200%",
          scrub: true,
          pin: true,
        },
      });

      tl.to(
        progress,
        {
          current: 1,
          ease: "none",
        },
        0
      );

      // Scene text animation (slide in)
      // tl.fromTo(
      //   ".scene-text",
      //   { opacity: 0, y: 50 },
      //   { opacity: 1, y: 0, duration: 1 },
      //   0.5 // start slightly later than intro text
      // );
      // tl.fromTo(
      //   ".scene-text",
      //   { opacity: 0, scale: 0.8 },
      //   { opacity: 1, scale: 1.3, ease: "none" },
      //   0.2
      // );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="section intro">
        <h1 className="intro-text">THE BEGINNING</h1>
      </section>

      <section className="section scene">
        <Scene3D progress={progress} />
        <SceneAnimator progress={progress} />
      </section>

      <section className="section reveal">
        <h1>THE REVEAL</h1>
      </section>

      <section className="section motion">
        <h1>THE JOURNEY CONTINUES</h1>
      </section>
    </>
  );
}
