import Link from 'next/link';
import { MapPin, Phone, Mail, Church } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1E1B4B', color: '#E2E8F0' }} className="mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Church Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#7C3AED' }}>
                <Church size={18} color="white" />
              </div>
              <span className="font-bold text-lg text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
                열린교회
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
              함께하는 믿음의 공동체.<br />
              모든 세대가 하나 되는 교회입니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">바로가기</h3>
            <ul className="flex flex-col gap-2">
              {[
                { href: '/about', label: '교회소개' },
                { href: '/worship', label: '예배안내' },
                { href: '/sermons', label: '설교다시보기' },
                { href: '/news', label: '교회소식' },
                { href: '/community', label: '커뮤니티' },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200 cursor-pointer"
                    style={{ color: '#94A3B8' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">오시는 길</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-sm" style={{ color: '#94A3B8' }}>
                <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#A78BFA' }} />
                <span>서울시 도봉구 도당로 118<br />거성학마을아파트상가 2층</span>
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: '#94A3B8' }}>
                <Phone size={16} style={{ color: '#A78BFA' }} />
                <span>02-000-0000</span>
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: '#94A3B8' }}>
                <Mail size={16} style={{ color: '#A78BFA' }} />
                <span>church@example.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2" style={{ borderColor: '#312E81' }}>
          <p className="text-xs" style={{ color: '#64748B' }}>
            © 2024 열린교회. All rights reserved.
          </p>
          <Link href="/admin" className="text-xs cursor-pointer transition-colors duration-200" style={{ color: '#64748B' }}>
            관리자
          </Link>
        </div>
      </div>
    </footer>
  );
}
