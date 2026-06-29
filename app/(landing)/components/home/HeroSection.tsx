"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "../image/ImageWithFallback";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-3xl font-bold font-[Syne] text-white">
      {count}
      {suffix}
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e3a8a 40%, #1d4ed8 70%, #0369a1 100%)",
      }}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="animate-blob absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, #3b82f6 0%, #1d4ed8 50%, transparent 70%)",
          }}
        />
        <div
          className="animate-blob-delay absolute top-1/2 -right-32 w-80 h-80 rounded-full opacity-15"
          style={{
            background:
              "radial-gradient(circle, #eab308 0%, #f97316 50%, transparent 70%)",
          }}
        />
        <div
          className="animate-blob absolute bottom-0 left-1/3 w-72 h-72 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, #06b6d4 0%, #3b82f6 50%, transparent 70%)",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-left">
            {/* Badge pill */}
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-yellow-300 font-medium border border-yellow-400/30">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              Dipercaya oleh 50+ Klien
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-[Syne] leading-tight mb-6">
              Solusi Bisnis{" "}
              <span className="gradient-text">Terpercaya</span>{" "}
              <br className="hidden lg:block" />
              untuk Masa Depan
            </h1>

            <p className="text-lg md:text-xl mb-10 text-blue-200 leading-relaxed max-w-xl">
              Kami menyediakan layanan berkualitas tinggi dengan dedikasi penuh
              untuk membantu mengembangkan bisnis Anda menuju kesuksesan yang
              berkelanjutan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Button
                asChild
                size="lg"
                className="btn-shimmer bg-yellow-400 text-blue-900 hover:bg-yellow-300 font-bold text-base px-8 rounded-2xl shadow-lg shadow-yellow-400/30 hover:shadow-yellow-400/50 transition-all duration-300 hover:scale-105 gap-2"
              >
                <a href="#contact">
                  Konsultasi Gratis
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-yellow-400/50 hover:border-white/50 font-semibold text-base px-8 rounded-2xl backdrop-blur-sm transition-all duration-300"
              >
                <a href="#about">Pelajari Lebih Lanjut</a>
              </Button>
            </div>

            {/* Animated Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { target: 50, suffix: "+", label: "Klien Puas" },
                { target: 95, suffix: "%", label: "Kepuasan" },
                { target: 50, suffix: "+", label: "Proyek" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  <div className="text-blue-300 text-sm mt-1">{stat.label}</div>
                  <div className="w-8 h-0.5 bg-yellow-400/50 mx-auto mt-2 rounded-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-fade-in-right">
            {/* Floating image frame */}
            <div className="animate-float relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-400/30 to-yellow-400/20 blur-xl" />
              {/* Yellow accent frame */}
              <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-yellow-400 via-yellow-300 to-orange-400 shadow-2xl shadow-yellow-400/20">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1675434303097-210c75b61d3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG9mZmljZSUyMHRlYW18ZW58MXx8fHwxNzU4NDMwMzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Tim profesional bekerja sama"
                  width={1080}
                  height={720}
                  className="w-full h-80 object-cover rounded-2xl"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-1.5 rounded-2xl bg-gradient-to-t from-blue-900/30 to-transparent" />
              </div>
            </div>

            {/* Floating badge top-right */}
            <div className="absolute -top-6 -right-4 glass rounded-2xl px-4 py-3 shadow-xl border border-white/20 animate-float-slow">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white text-sm font-semibold">
                  Klien Aktif
                </span>
              </div>
              <div className="text-2xl font-bold text-white font-[Syne]">
                50+
              </div>
            </div>

            {/* Floating badge bottom-left */}
            <div className="absolute -bottom-6 -left-4 glass rounded-2xl px-4 py-3 shadow-xl border border-white/20 animate-float delay-300">
              <div className="text-yellow-400 text-xs font-semibold mb-1">
                ⭐ Rating Klien
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-white font-[Syne]">
                  4.9
                </span>
                <span className="text-blue-300 text-sm">/5.0</span>
              </div>
            </div>

            {/* Decorative dots */}
            <div
              className="absolute -bottom-12 right-8 w-20 h-20 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #eab308 1.5px, transparent 1.5px)",
                backgroundSize: "10px 10px",
              }}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-blue-300 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  );
}
