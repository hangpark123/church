'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: '함께하는 믿음의\n공동체',
    subtitle: '열린교회에 오신 것을 환영합니다',
    bg: 'from-violet-600 to-purple-800',
    accent: '#CA8A04',
  },
  {
    id: 2,
    title: '말씀 위에\n세워진 교회',
    subtitle: '매 주일 은혜로운 예배로 함께합니다',
    bg: 'from-indigo-600 to-violet-700',
    accent: '#A78BFA',
  },
  {
    id: 3,
    title: '청년과 학생이\n함께하는 곳',
    subtitle: 'MZ세대와 함께 성장하는 교회',
    bg: 'from-purple-700 to-indigo-800',
    accent: '#FDE68A',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setTransitioning(false);
    }, 150);
  }, [transitioning]);

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <div className="relative w-full overflow-hidden" style={{ height: 'clamp(400px, 60vh, 600px)' }}>
      {/* Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slide.bg} transition-opacity duration-300`}
        style={{ opacity: transitioning ? 0 : 1 }}
      />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 20% 80%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Content */}
      <div
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 transition-opacity duration-300"
        style={{ opacity: transitioning ? 0 : 1 }}
      >
        <div
          className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-5"
          style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
        >
          {slide.subtitle}
        </div>
        <h1
          className="text-4xl md:text-6xl font-bold text-white mb-6 whitespace-pre-line"
          style={{ fontFamily: 'Outfit, sans-serif', textShadow: '0 2px 12px rgba(0,0,0,0.2)' }}
        >
          {slide.title}
        </h1>
        <div className="flex gap-4">
          <a
            href="/worship"
            className="px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer"
            style={{ backgroundColor: 'white', color: '#7C3AED' }}
          >
            예배 안내 보기
          </a>
          <a
            href="/about"
            className="px-6 py-3 rounded-xl font-semibold text-sm border transition-all duration-200 cursor-pointer"
            style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}
          >
            교회 소개
          </a>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200 z-20"
        style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
        aria-label="이전 슬라이드"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200 z-20"
        style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
        aria-label="다음 슬라이드"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="rounded-full transition-all duration-200 cursor-pointer"
            style={{
              width: i === current ? '24px' : '8px',
              height: '8px',
              backgroundColor: i === current ? 'white' : 'rgba(255,255,255,0.5)',
            }}
            aria-label={`슬라이드 ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
