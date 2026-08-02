"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

export default function HeroImage() {
  const [rotation, setRotation] = useState(90);
  const [hovering, setHovering] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const targetScale = hovering ? 1.03 : 1;
  const hoverTransition = hovering
    ? "transform 300ms cubic-bezier(.15,.83,.35,1)"
    : "transform 200ms ease-in-out";
  const bounceAnimation = bouncing
    ? "chili-bounce 300ms cubic-bezier(.34,1.56,.64,1)"
    : "none";

  const onClick = useCallback(() => {
    const delta = 20 + Math.random() * 340;
    setRotation((r) => r + delta);
    setBouncing(false);
    requestAnimationFrame(() => {
      setBouncing(true);
      setTimeout(() => setBouncing(false), 300);
    });
  }, []);

  return (
    <div
      className="w-full max-w-2xl"
      style={{
        transform: `rotate(${rotation}deg) scaleY(-1)`,
        transition: "transform 500ms cubic-bezier(.34,1.56,.64,1)",
      }}
    >
      <Image
        src="/chili-dog.jpg"
        alt="A chili dog topped with bacon"
        width={1200}
        height={900}
        priority
        onClick={onClick}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="lighten w-full h-auto cursor-pointer"
        style={
          {
            borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-lg)",
            "--target-scale": targetScale,
            transform: `scale(${targetScale})`,
            transition: hoverTransition,
            animation: bounceAnimation,
          } as React.CSSProperties
        }
      />
    </div>
  );
}
