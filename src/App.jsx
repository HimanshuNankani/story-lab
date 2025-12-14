import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Intro – load animation
    gsap.from(".intro h1", {
      opacity: 0,
      y: 80,
      duration: 2.5,
      ease: "power3.out",
    });

    // Layout – scroll animation
    gsap.fromTo(
      ".layout h1",
      {
        opacity: 0,
        y: 300,
        scale: 0.6,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        scrollTrigger: {
          trigger: ".layout",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          // markers: true,
        },
      }
    );
  }, []);

  return (
    <main>
      <section className="panel intro">
        <h1>A webpage begins as text.</h1>
      </section>

      <section className="panel layout">
        <h1>Then structure appears.</h1>
      </section>

      <section className="panel motion">
        <h1>Motion brings it to life.</h1>
      </section>

      <section className="panel future">
        <h1>The future is immersive.</h1>
      </section>
    </main>
  );
}
