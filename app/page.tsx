import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSlider from '@/components/HeroSlider';
import Link from 'next/link';
import { getAnnouncements, getPosts } from '@/lib/data';
import { Clock, ChevronRight, Heart, MessageCircle, Bell } from 'lucide-react';

export default function HomePage() {
  const announcements = getAnnouncements().slice(0, 3);
  const posts = getPosts().slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero Slider */}
        <HeroSlider />

        {/* 예배 시간 요약 */}
        <section className="bg-white border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: '주일 1부 예배', time: '오전 9:30' },
                { label: '주일 2부 예배', time: '오전 11:00' },
                { label: '오후 예배', time: '오후 2:00' },
                { label: '새벽 기도', time: '오전 5:30' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: '#FAF5FF' }}>
                  <Clock size={18} style={{ color: '#7C3AED' }} />
                  <div>
                    <p className="text-xs font-medium" style={{ color: '#64748B' }}>{item.label}</p>
                    <p className="text-sm font-bold" style={{ color: '#1E1B4B' }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 공지사항 미리보기 */}
        <section className="max-w-6xl mx-auto px-4 py-14">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Bell size={20} style={{ color: '#7C3AED' }} />
              <h2 className="text-xl font-bold" style={{ color: '#1E1B4B' }}>교회 소식</h2>
            </div>
            <Link href="/news" className="flex items-center gap-1 text-sm font-medium cursor-pointer transition-colors duration-200" style={{ color: '#7C3AED' }}>
              전체 보기 <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {announcements.map(a => (
              <Link
                key={a.id}
                href="/news"
                className="block p-5 bg-white rounded-2xl border transition-all duration-200 cursor-pointer hover:shadow-md"
                style={{ borderColor: '#E2E8F0' }}
              >
                <div className="flex gap-2 mb-3">
                  <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
                    {a.category}
                  </span>
                  {a.pinned && (
                    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: '#FEF3C7', color: '#CA8A04' }}>
                      고정
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-sm mb-2 line-clamp-2" style={{ color: '#1E1B4B' }}>{a.title}</h3>
                <p className="text-xs line-clamp-2 mb-3" style={{ color: '#64748B' }}>{a.content}</p>
                <time className="text-xs" style={{ color: '#94A3B8' }}>{a.date}</time>
              </Link>
            ))}
          </div>
        </section>

        {/* 커뮤니티 미리보기 */}
        <section className="py-14" style={{ backgroundColor: '#F8F7FF' }}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold" style={{ color: '#1E1B4B' }}>커뮤니티</h2>
              <Link href="/community" className="flex items-center gap-1 text-sm font-medium cursor-pointer transition-colors duration-200" style={{ color: '#7C3AED' }}>
                전체 보기 <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {posts.map(post => (
                <Link
                  key={post.id}
                  href="/community"
                  className="block p-5 bg-white rounded-2xl border transition-all duration-200 cursor-pointer hover:shadow-md"
                  style={{ borderColor: '#E2E8F0' }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-sm" style={{ color: '#1E1B4B' }}>{post.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
                      {post.category}
                    </span>
                  </div>
                  <p className="text-xs line-clamp-2 mb-4" style={{ color: '#64748B' }}>{post.content}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: '#A78BFA' }}>
                        {post.author[0]}
                      </div>
                      <span className="text-xs" style={{ color: '#64748B' }}>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: '#94A3B8' }}>
                      <span className="flex items-center gap-1"><Heart size={12} /> {post.likes}</span>
                      <span className="flex items-center gap-1"><MessageCircle size={12} /> {post.comments}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA 배너 */}
        <section className="max-w-6xl mx-auto px-4 py-14">
          <div className="rounded-3xl p-8 md:p-12 text-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">처음 오시는 분들 환영합니다</h2>
            <p className="mb-6 text-sm" style={{ color: '#DDD6FE' }}>
              어떤 분이든 열린 마음으로 함께합니다.<br className="hidden md:block" />
              오시는 길 안내와 예배 시간을 확인해 보세요.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/about" className="px-6 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-colors duration-200" style={{ backgroundColor: 'white', color: '#7C3AED' }}>
                오시는 길
              </Link>
              <Link href="/worship" className="px-6 py-3 rounded-xl font-semibold text-sm border cursor-pointer transition-colors duration-200" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}>
                예배 안내
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
