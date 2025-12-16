import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function SceneAnimator({ progress }) {
  const textRef = useRef(null);

  useLayoutEffect(() => {
    // Initial state
    gsap.set(textRef.current, {
      opacity: 0,
      scale: 0.6,
    });

    const update = () => {
      const p = progress.current;

      let scale = 0.6;
      let opacity = 0;

      // ENTER
      if (p < 0.25) {
        scale = 0.6 + p * 3.2;
        opacity = p * 4;
      }
      // HOLD
      else if (p < 0.7) {
        scale = 1.4;
        opacity = 1;
      }
      // EXIT
      else {
        scale = 1.4 - (p - 0.7) * 2.7;
        opacity = 1 - (p - 0.7) * 3.3;
      }

      gsap.set(textRef.current, {
        scale,
        opacity,
      });
    };

    // Attach to GSAP render loop
    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <h1 ref={textRef} className="scene-text">
      A WORLD FORMS
    </h1>
  );
}
