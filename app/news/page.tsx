import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getAnnouncements } from '@/lib/data';
import { Pin, Calendar, Tag } from 'lucide-react';

export default function NewsPage() {
  const announcements = getAnnouncements();
  const pinned = announcements.filter(a => a.pinned);
  const regular = announcements.filter(a => !a.pinned);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Page Header */}
        <div className="py-14 text-center" style={{ background: 'linear-gradient(135deg, #FAF5FF, #F3E8FF)' }}>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#1E1B4B' }}>교회 소식</h1>
          <p className="text-sm" style={{ color: '#64748B' }}>열린교회의 소식을 전합니다</p>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-16">
          {/* 고정 공지 */}
          {pinned.length > 0 && (
            <div className="mb-10">
              <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: '#7C3AED' }}>
                <Pin size={14} /> 고정 공지
              </h2>
              <div className="flex flex-col gap-3">
                {pinned.map(a => (
                  <div key={a.id} className="p-5 rounded-2xl border" style={{ backgroundColor: '#FEF9FF', borderColor: '#DDD6FE' }}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold" style={{ color: '#1E1B4B' }}>{a.title}</h3>
                      <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full flex-shrink-0" style={{ backgroundColor: '#FEF3C7', color: '#CA8A04' }}>
                        <Pin size={10} /> 고정
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: '#475569' }}>{a.content}</p>
                    <div className="flex items-center gap-3 text-xs" style={{ color: '#94A3B8' }}>
                      <span className="flex items-center gap-1"><Tag size={11} /> {a.category}</span>
                      <span className="flex items-center gap-1"><Calendar size={11} /> {a.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 일반 공지 */}
          <div>
            {pinned.length > 0 && (
              <h2 className="text-sm font-semibold mb-4" style={{ color: '#64748B' }}>전체 공지</h2>
            )}
            <div className="flex flex-col gap-3">
              {[...pinned, ...regular].map((a, idx) => (
                <details key={a.id} className="group bg-white rounded-2xl border overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none" style={{ userSelect: 'none' }}>
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <span className="text-xs font-bold w-6 flex-shrink-0" style={{ color: '#94A3B8' }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          {a.pinned && (
                            <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#FEF3C7', color: '#CA8A04' }}>고정</span>
                          )}
                          <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>{a.category}</span>
                        </div>
                        <h3 className="font-semibold text-sm truncate" style={{ color: '#1E1B4B' }}>{a.title}</h3>
                      </div>
                    </div>
                    <span className="ml-4 text-xs flex-shrink-0" style={{ color: '#94A3B8' }}>{a.date}</span>
                  </summary>
                  <div className="px-5 pb-5 pt-0 border-t" style={{ borderColor: '#F1F5F9' }}>
                    <p className="text-sm leading-relaxed pt-4" style={{ color: '#475569' }}>{a.content}</p>
                  </div>
                </details>
              ))}
            </div>

            {announcements.length === 0 && (
              <div className="py-20 text-center rounded-2xl border border-dashed" style={{ borderColor: '#E2E8F0' }}>
                <p className="text-sm" style={{ color: '#94A3B8' }}>등록된 공지사항이 없습니다.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
