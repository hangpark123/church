'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Church } from 'lucide-react';

const navLinks = [
  { href: '/about', label: '교회소개' },
  { href: '/worship', label: '예배안내' },
  { href: '/sermons', label: '설교다시보기' },
  { href: '/news', label: '교회소식' },
  { href: '/community', label: '커뮤니티' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer" onClick={() => setMobileOpen(false)}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#7C3AED' }}>
            <Church size={18} color="white" />
          </div>
          <span className="font-bold text-lg" style={{ color: '#1E1B4B', fontFamily: 'Outfit, sans-serif' }}>
            열린교회
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(link => {
            const active = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer"
                  style={{
                    color: active ? '#7C3AED' : '#475569',
                    backgroundColor: active ? '#F3E8FF' : 'transparent',
                  }}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg cursor-pointer transition-colors duration-200"
          style={{ color: '#475569' }}
          onClick={() => setMobileOpen(prev => !prev)}
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pb-4">
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map(link => {
              const active = pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer"
                    style={{
                      color: active ? '#7C3AED' : '#475569',
                      backgroundColor: active ? '#F3E8FF' : 'transparent',
                    }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
