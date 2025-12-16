import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./App.css";
import Scene3D from "./components/Scene3D";

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const progress = useRef(0);

  useLayoutEffect(() => {
    gsap.from(".intro h1", {
      opacity: 0,
      y: 80,
      duration: 1.2,
      ease: "power3.out",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".scene",
        start: "top top",
        end: "+=200%",
        scrub: true,
        pin: true,
      },
    });

    // tl.fromTo(
    //   ".scene-text",
    //   { opacity: 0, y: 120, scale: 0.85 },
    //   { opacity: 1, y: 0, scale: 1, ease: "power3.out", duration: 1 }
    // )
    //   .to(".scene-text", {
    //     scale: 1.15,
    //     ease: "power2.inOut",
    //     duration: 1,
    //   })
    //   .to(".scene-text", {
    //     opacity: 0,
    //     y: -120,
    //     ease: "power3.in",
    //     duration: 1,
    //   });
    tl.to(progress, {
      current: 1,
      ease: "none",
    });

    return () => {
      // ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <>
      <section className="section intro">
        <h1>THE BEGINNING</h1>
      </section>

      <section className="section scene">
        <Scene3D progress={progress} />
        <h1 className="scene-text">A WORLD FORMS</h1>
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
