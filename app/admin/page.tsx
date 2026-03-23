import Link from 'next/link';
import { getAnnouncements, getSermons, getPosts } from '@/lib/data';
import { Bell, Video, MessageSquare, ChevronRight, LayoutDashboard, Settings } from 'lucide-react';

export default function AdminPage() {
  const announcements = getAnnouncements();
  const sermons = getSermons();
  const posts = getPosts();

  const stats = [
    { label: '공지사항', count: announcements.length, icon: <Bell size={22} />, color: '#7C3AED', bg: '#F3E8FF', href: '/admin/announcements' },
    { label: '설교 영상', count: sermons.length, icon: <Video size={22} />, color: '#5B21B6', bg: '#EDE9FE', href: '/admin/sermons' },
    { label: '커뮤니티 글', count: posts.length, icon: <MessageSquare size={22} />, color: '#CA8A04', bg: '#FEF3C7', href: '/admin/posts' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F7FF' }}>
      {/* Admin Header */}
      <header className="bg-white border-b" style={{ borderColor: '#E2E8F0' }}>
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#7C3AED' }}>
              <Settings size={16} color="white" />
            </div>
            <span className="font-bold" style={{ color: '#1E1B4B', fontFamily: 'Outfit, sans-serif' }}>
              열린교회 관리자
            </span>
          </div>
          <Link href="/" className="text-sm cursor-pointer transition-colors duration-200" style={{ color: '#64748B' }}>
            사이트로 돌아가기
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Welcome */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <LayoutDashboard size={18} style={{ color: '#7C3AED' }} />
            <h1 className="text-xl font-bold" style={{ color: '#1E1B4B' }}>대시보드</h1>
          </div>
          <p className="text-sm" style={{ color: '#64748B' }}>교회 홈페이지를 관리합니다.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {stats.map(stat => (
            <Link
              key={stat.label}
              href={stat.href}
              className="bg-white rounded-2xl p-6 border flex items-center justify-between cursor-pointer transition-all duration-200 hover:shadow-md"
              style={{ borderColor: '#E2E8F0' }}
            >
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#64748B' }}>{stat.label}</p>
                <p className="text-3xl font-bold" style={{ color: '#1E1B4B' }}>{stat.count}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: stat.bg, color: stat.color }}>
                {stat.icon}
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="text-base font-bold mb-4" style={{ color: '#1E1B4B' }}>빠른 관리</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { href: '/admin/announcements', label: '공지사항 관리', desc: '공지를 작성하고 수정합니다', icon: <Bell size={20} />, color: '#7C3AED' },
            { href: '/admin/sermons', label: '설교 영상 관리', desc: '유튜브 설교 영상을 등록합니다', icon: <Video size={20} />, color: '#5B21B6' },
            { href: '/admin/posts', label: '커뮤니티 관리', desc: '게시글을 확인하고 삭제합니다', icon: <MessageSquare size={20} />, color: '#CA8A04' },
          ].map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white rounded-2xl p-5 border flex items-center justify-between cursor-pointer transition-all duration-200 hover:shadow-md group"
              style={{ borderColor: '#E2E8F0' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F3E8FF', color: item.color }}>
                  {item.icon}
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#1E1B4B' }}>{item.label}</p>
                  <p className="text-xs" style={{ color: '#94A3B8' }}>{item.desc}</p>
                </div>
              </div>
              <ChevronRight size={16} style={{ color: '#94A3B8' }} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
