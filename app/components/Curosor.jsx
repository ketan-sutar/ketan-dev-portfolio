"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Cursor = ({ isActive, containerRef }) => {
  const circle = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const delayedMouse = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);
  const isInside = useRef(false);

  const size = isActive ? 200 : 20;

  const lerp = (x, y, a) => x * (1 - a) + y * a;

  const moveToCenter = () => {
    const rect = containerRef.current.getBoundingClientRect();
    mouse.current.x = rect.left + rect.width / 2;
    mouse.current.y = rect.top + rect.height / 2;
  };

  const manageMouseMove = (e) => {
    isInside.current = true;
    mouse.current.x = e.clientX;
    mouse.current.y = e.clientY;
  };

  const handleMouseLeave = () => {
    isInside.current = false;
    moveToCenter();
  };

  const animate = () => {
    delayedMouse.current.x = lerp(
      delayedMouse.current.x,
      mouse.current.x,
      0.18
    );
    delayedMouse.current.y = lerp(
      delayedMouse.current.y,
      mouse.current.y,
      0.18
    );

    // Apply CSS vars ONLY to section
    containerRef.current.style.setProperty(
      "--x",
      `${delayedMouse.current.x}px`
    );
    containerRef.current.style.setProperty(
      "--y",
      `${delayedMouse.current.y}px`
    );
    containerRef.current.style.setProperty(
      "--r",
      isActive ? "220px" : "0px"
    );

    gsap.set(circle.current, {
      x: delayedMouse.current.x,
      y: delayedMouse.current.y,
      xPercent: -50,
      yPercent: -50,
    });

    rafId.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Set initial center
    moveToCenter();

    container.addEventListener("mousemove", manageMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    animate();

    return () => {
      container.removeEventListener("mousemove", manageMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [isActive]);

  return (
    <div
      ref={circle}
      className="absolute top-0 left-0 pointer-events-none z-50 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Blur */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          backgroundColor: "#BCE4F2",
          filter: `blur(${isActive ? 20 : 0}px)`,
          transition: "all 0.3s ease",
        }}
      />

      {/* Arrow */}
      <div
        style={{
          opacity: isActive ? 1 : 0,
          transform: `scale(${isActive ? 1 : 0})`,
          transition: "all 0.3s ease",
          fontSize: 48,
          color: "#000",
        }}
      >
        →
      </div>
    </div>
  );
};

export default Cursor;
