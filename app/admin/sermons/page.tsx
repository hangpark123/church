import Link from 'next/link';
import { getSermons, Sermon } from '@/lib/data';
import { createSermon, deleteSermon } from '@/lib/actions';
import { ArrowLeft, Trash2, Play, PlusCircle } from 'lucide-react';

const CATEGORIES: Array<Sermon['category']> = ['주일설교', '오후예배설교', '새벽기도설교'];

export default function AdminSermonsPage() {
  const sermons = getSermons();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F7FF' }}>
      <header className="bg-white border-b" style={{ borderColor: '#E2E8F0' }}>
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2 text-sm cursor-pointer transition-colors duration-200" style={{ color: '#64748B' }}>
            <ArrowLeft size={16} /> 대시보드
          </Link>
          <span style={{ color: '#E2E8F0' }}>/</span>
          <span className="text-sm font-semibold" style={{ color: '#1E1B4B' }}>설교 영상 관리</span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* 등록 폼 */}
        <div className="bg-white rounded-2xl border p-6 mb-8" style={{ borderColor: '#E2E8F0' }}>
          <h2 className="font-bold mb-5 flex items-center gap-2" style={{ color: '#1E1B4B' }}>
            <PlusCircle size={18} style={{ color: '#7C3AED' }} /> 새 설교 등록
          </h2>
          <form action={createSermon} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>카테고리</label>
                <select
                  name="category"
                  required
                  className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none cursor-pointer transition-colors focus:border-violet-400"
                  style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>설교자</label>
                <input
                  name="preacher"
                  type="text"
                  required
                  placeholder="담임목사"
                  className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors focus:border-violet-400"
                  style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>설교 제목</label>
              <input
                name="title"
                type="text"
                required
                placeholder="설교 제목을 입력하세요"
                className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors focus:border-violet-400"
                style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>날짜</label>
                <input
                  name="date"
                  type="date"
                  required
                  className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors cursor-pointer focus:border-violet-400"
                  style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>
                  유튜브 영상 ID
                  <span className="ml-1 font-normal" style={{ color: '#94A3B8' }}>(예: dQw4w9WgXcQ)</span>
                </label>
                <input
                  name="youtubeId"
                  type="text"
                  placeholder="YouTube 영상 ID"
                  className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors focus:border-violet-400"
                  style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#475569' }}>설교 요약</label>
              <textarea
                name="description"
                rows={2}
                placeholder="간단한 설교 소개를 입력하세요"
                className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none resize-none transition-colors focus:border-violet-400"
                style={{ borderColor: '#E2E8F0', backgroundColor: '#FAFAFA', color: '#1E1B4B' }}
              />
            </div>
            <input type="hidden" name="thumbnail" value="" />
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
          등록된 설교 ({sermons.length})
        </h2>
        <div className="flex flex-col gap-3">
          {sermons.map(s => (
            <div key={s.id} className="bg-white rounded-2xl border p-5 flex items-center justify-between gap-4" style={{ borderColor: '#E2E8F0' }}>
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F3E8FF' }}>
                  <Play size={16} style={{ color: '#7C3AED' }} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>{s.category}</span>
                    <span className="text-xs" style={{ color: '#94A3B8' }}>{s.date}</span>
                  </div>
                  <p className="font-semibold text-sm truncate" style={{ color: '#1E1B4B' }}>{s.title}</p>
                  <p className="text-xs" style={{ color: '#94A3B8' }}>{s.preacher} | {s.youtubeId || '영상 없음'}</p>
                </div>
              </div>
              <form action={deleteSermon.bind(null, s.id)}>
                <button
                  type="submit"
                  className="p-2 rounded-lg cursor-pointer transition-colors duration-200"
                  style={{ color: '#94A3B8' }}
                  aria-label="삭제"
                >
                  <Trash2 size={16} />
                </button>
              </form>
            </div>
          ))}

          {sermons.length === 0 && (
            <div className="py-14 text-center rounded-2xl border border-dashed" style={{ borderColor: '#E2E8F0' }}>
              <p className="text-sm" style={{ color: '#94A3B8' }}>등록된 설교 영상이 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
