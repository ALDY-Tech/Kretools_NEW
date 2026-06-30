"use client";

import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRef, useState } from "react";

// ✅ Edit data testimonial di sini
const testimonials = [
  {
    name: "Bembi Kris Foklan",
    position: "Founder, PT Blue Yellow Indonesia",
    content:
      "Kretools telah membantu kami mengoptimalkan website perusahaan dengan sangat baik. Tim mereka profesional dan hasil yang diberikan melebihi ekspektasi kami.",
    rating: 5,
    avatar: "BK",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Sari Dewi",
    position: "Direktur, Global Trade",
    content:
      "Layanan web development mereka sangat membantu bisnis kami go digital. Desain modern dan performa website sangat memuaskan.",
    rating: 5,
    avatar: "SD",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    name: "Ahmad Rahman",
    position: "Founder, Creative Solutions",
    content:
      "Dukungan tim Kretools luar biasa. Setiap kali ada kendala, tim selalu siap membantu dengan solusi yang tepat dan cepat.",
    rating: 5,
    avatar: "AR",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    name: "Rina Marlina",
    position: "CEO, PT Maju Bersama",
    content:
      "Solusi digital dari Kretools benar-benar mengubah cara kami berbisnis. Penjualan online kami meningkat signifikan dalam 3 bulan.",
    rating: 5,
    avatar: "RM",
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    name: "Doni Setiawan",
    position: "COO, Startup Nusantara",
    content:
      "Kretools bukan sekadar vendor, mereka mitra bisnis sejati yang benar-benar peduli dengan pertumbuhan perusahaan kami.",
    rating: 5,
    avatar: "DS",
    gradient: "from-sky-500 to-blue-500",
  },
  {
    name: "Hesti Pratiwi",
    position: "Marketing Director, Brand Co.",
    content:
      "Tim Kretools memahami kebutuhan brand kami dengan sangat baik. Hasil kerja selalu memuaskan, tepat waktu, dan on budget.",
    rating: 5,
    avatar: "HP",
    gradient: "from-orange-400 to-rose-500",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-white/10 text-white/10"
          }`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div
      className="rounded-2xl p-6 relative overflow-hidden h-full flex flex-col"
      style={{
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      {/* Quote decoration */}
      <div className="absolute -top-2 -right-2 opacity-10">
        <Quote className="w-16 h-16 text-white" />
      </div>

      <StarRating rating={t.rating} />

      {/* Content */}
      <p className="text-white/80 text-sm leading-relaxed mb-5 italic flex-1">
        &ldquo;{t.content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/10">
        <Avatar className="w-10 h-10 ring-2 ring-white/20">
          <AvatarFallback
            className={`bg-gradient-to-br ${t.gradient} text-white text-sm font-bold`}
          >
            {t.avatar}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="text-white font-semibold text-sm">{t.name}</div>
          <div className="text-white/50 text-xs">{t.position}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Mobile Slider ────────────────────────────────────────────────────────────
function MobileSlider() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const total = testimonials.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const delta = touchStartX.current - touchEndX.current;
    if (delta > 40) next();
    else if (delta < -40) prev();
  };

  return (
    <div className="relative px-4">
      {/* Card container */}
      <div
        className="overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-400 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="w-full flex-shrink-0 px-1">
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next buttons */}
      <div className="flex items-center justify-between mt-5">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95"
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
          aria-label="Sebelumnya"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Dot indicators */}
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-300"
              aria-label={`Testimoni ${i + 1}`}
              style={{
                width: i === current ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background:
                  i === current
                    ? "linear-gradient(135deg, #fbbf24, #f97316)"
                    : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95"
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
          aria-label="Selanjutnya"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Counter */}
      <p className="text-center text-white/40 text-xs mt-3">
        {current + 1} / {total}
      </p>
    </div>
  );
}

// ─── Desktop Marquee ──────────────────────────────────────────────────────────
function DesktopMarquee() {
  const all = [...testimonials, ...testimonials];
  return (
    <div className="relative">
      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #0f172a, transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #0f172a, transparent)" }}
      />
      <div className="flex animate-marquee" style={{ willChange: "transform" }}>
        {all.map((t, i) => (
          <div key={i} className="flex-shrink-0 w-80 mx-4">
            <TestimonialCard t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 overflow-hidden relative"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0f172a 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 left-1/4 w-64 h-64 rounded-full pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, #3b82f6, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full pointer-events-none opacity-15"
        style={{
          background: "radial-gradient(circle, #eab308, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Header */}
      <div className="container mx-auto px-4 mb-10 md:mb-14">
        <div className="text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 text-sm text-yellow-300 font-medium border border-yellow-400/30"
            style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(8px)" }}
          >
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            Testimoni Klien
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-[Syne] text-white mb-4">
            Apa Kata{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #fbbf24, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Klien Kami
            </span>
          </h2>
          <p className="text-blue-300 max-w-xl mx-auto text-base md:text-lg">
            Kepuasan klien adalah prioritas utama kami. Berikut testimoni dari
            klien yang telah merasakan manfaat layanan Kretools.
          </p>
        </div>
      </div>

      {/* Mobile: swipe slider | Desktop: auto marquee */}
      <div className="block md:hidden">
        <MobileSlider />
      </div>
      <div className="hidden md:block">
        <DesktopMarquee />
      </div>

      {/* Rating summary */}
      <div className="container mx-auto px-4 mt-10 md:mt-14">
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold font-[Syne] text-white mb-1">
              4.9
            </div>
            <div className="flex justify-center gap-0.5 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-blue-300 text-sm">Rating Keseluruhan</div>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold font-[Syne] text-white mb-1">
              50+
            </div>
            <div className="text-blue-300 text-sm">Klien Puas</div>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold font-[Syne] text-white mb-1">
              95%
            </div>
            <div className="text-blue-300 text-sm">Tingkat Retensi</div>
          </div>
        </div>
      </div>
    </section>
  );
}
