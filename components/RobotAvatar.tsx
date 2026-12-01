"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface RobotAvatarProps {
  src?: string;
  alt?: string;
}

export default function RobotAvatar({
  src = "/images/robot.png",
  alt = "Murtaza Afzali AI Robot Avatar",
}: RobotAvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const robotLayerRef = useRef<HTMLDivElement>(null);
  const glowLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // محاسبه فاصله نرمال‌شده موس نسبت به مرکز ربات (بین -1 تا 1)
      const dx = (e.clientX - centerX) / (window.innerWidth / 2.2);
      const dy = (e.clientY - centerY) / (window.innerHeight / 2.2);

      targetX = Math.max(-1, Math.min(1, dx));
      targetY = Math.max(-1, Math.min(1, dy));
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const animate = () => {
      // حرکت فوق‌العاده نرم (Smooth Lerp)
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      // چرخش سه‌بعدی و جابه‌جایی جزئی ربات به سمت موس
      if (robotLayerRef.current) {
        const rotateY = currentX * 26; // چرخش چپ و راست
        const rotateX = -currentY * 22; // چرخش بالا و پایین
        const translateX = currentX * 10;
        const translateY = currentY * 8;

        robotLayerRef.current.style.transform = `
          perspective(700px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translate3d(${translateX}px, ${translateY}px, 12px)
        `;
      }

      // حرکت هاله نوری پشت ربات هم‌جهت با نگاه
      if (glowLayerRef.current) {
        glowLayerRef.current.style.transform = `translate3d(${currentX * 22}px, ${currentY * 22}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-60 h-60 mb-6 flex items-center justify-center select-none cursor-pointer group"
    >
      {/* قاب دایره‌ای شیشه‌ای هماهنگ با تم کهکشانی سایت */}
      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-yellow-300 shadow-2xl backdrop-blur-lg bg-gradient-to-b from-indigo-950/60 via-purple-950/45 to-black/70 avatar-glow flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        {/* نور داینامیک متحرک پشت ربات */}
        <div
          ref={glowLayerRef}
          className="absolute w-36 h-36 rounded-full bg-cyan-400/25 blur-2xl pointer-events-none will-change-transform transition-colors duration-300 group-hover:bg-yellow-300/30"
        />

        {/* لایه شناور (Floating) */}
        <div className="robot-float w-48 h-48 flex items-center justify-center">
          {/* لایه چرخش سه‌بعدی دنبال‌کننده موس */}
          <div
            ref={robotLayerRef}
            className="w-full h-full flex items-center justify-center will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <Image
              src={src}
              alt={alt}
              width={200}
              height={200}
              priority
              draggable={false}
              className="w-44 h-44 object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* چراغ سبز وضعیت آنلاین */}
      <span className="absolute top-3 right-3 flex h-6 w-6 pointer-events-none">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-65"></span>
        <span className="relative inline-flex rounded-full h-6 w-6 bg-green-400 border-4 border-indigo-950 shadow-[0_0_14px_rgba(74,222,128,0.9)]"></span>
      </span>

      <style jsx>{`
        .avatar-glow {
          box-shadow: 0 0 40px rgba(253, 224, 71, 0.35);
        }
        .robot-float {
          animation: robotFloat 3.6s ease-in-out infinite;
        }
        @keyframes robotFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-9px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .robot-float {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}