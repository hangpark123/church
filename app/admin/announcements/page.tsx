import Link from 'next/link';
import { getAnnouncements } from '@/lib/data';
import { createAnnouncement, deleteAnnouncement } from '@/lib/actions';
import { ArrowLeft, Trash2, Pin, PlusCircle } from 'lucide-react';

export default function AdminAnnouncementsPage() {
  const announcements = getAnnouncements();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F7FF' }}>
      <header className="bg-white border-b" style={{ borderColor: '#E2E8F0' }}>
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2 text-sm cursor-pointer transition-colors duration-200" style={{ color: '#64748B' }}>
            <ArrowLeft size={16} /> 대시보드
          </Link>
          <span style={{ color: '#E2E8F0' }}>/</span>
          <span className="text-sm font-semibold" style={{ color: '#1E1B4B' }}>공지사항 관리</span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* 새 공지 작성 */}
        <div className="bg-white rounded-2xl border p-6 mb-8" style={{ borderColor: '#E2E8F0' }}>
          <h2 className="font-bold mb-5 flex items-center gap-2" style={{ color: '#1E1B4B' }}>
            <PlusCircle size={18} style={{ color: '#7C3AED' }} /> 새 공지 작성
          </h2>
          <form action={createAnnouncement} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>카테고리</label>
                <input
                  name="category"
                  type="text"
                  required
                  placeholder="예: 예배, 청년부, 시설..."
                  className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-violet-400 transition-colors"
                  style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
                />
              </div>
              <div className="flex items-end gap-3">
                <label className="flex items-center gap-2 cursor-pointer pb-2.5">
                  <input type="checkbox" name="pinned" value="true" className="w-4 h-4 cursor-pointer accent-violet-600" />
                  <span className="text-sm" style={{ color: '#475569' }}>상단 고정</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>제목</label>
              <input
                name="title"
                type="text"
                required
                placeholder="공지 제목을 입력하세요"
                className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-violet-400 transition-colors"
                style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>내용</label>
              <textarea
                name="content"
                required
                rows={4}
                placeholder="공지 내용을 입력하세요"
                className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none resize-none focus:border-violet-400 transition-colors"
                style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
              />
            </div>
            <button
              type="submit"
              className="self-end px-6 py-2.5 rounded-xl font-semibold text-sm text-white cursor-pointer transition-colors duration-200"
              style={{ backgroundColor: '#7C3AED' }}
            >
              등록하기
            </button>
          </form>
        </div>

        {/* 목록 */}
        <h2 className="text-base font-bold mb-4" style={{ color: '#1E1B4B' }}>
          등록된 공지 ({announcements.length})
        </h2>
        <div className="flex flex-col gap-3">
          {announcements.map(a => (
            <div key={a.id} className="bg-white rounded-2xl border p-5 flex items-start justify-between gap-4" style={{ borderColor: '#E2E8F0' }}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  {a.pinned && (
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#FEF3C7', color: '#CA8A04' }}>
                      <Pin size={9} /> 고정
                    </span>
                  )}
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>{a.category}</span>
                  <span className="text-xs" style={{ color: '#94A3B8' }}>{a.date}</span>
                </div>
                <p className="font-semibold text-sm truncate" style={{ color: '#1E1B4B' }}>{a.title}</p>
                <p className="text-xs mt-1 line-clamp-1" style={{ color: '#64748B' }}>{a.content}</p>
              </div>
              <form action={deleteAnnouncement.bind(null, a.id)}>
                <button
                  type="submit"
                  className="p-2 rounded-lg cursor-pointer transition-colors duration-200"
                  style={{ color: '#94A3B8' }}
                  aria-label="삭제"
                  title="삭제"
                >
                  <Trash2 size={16} />
                </button>
              </form>
            </div>
          ))}

          {announcements.length === 0 && (
            <div className="py-14 text-center rounded-2xl border border-dashed" style={{ borderColor: '#E2E8F0' }}>
              <p className="text-sm" style={{ color: '#94A3B8' }}>등록된 공지사항이 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
