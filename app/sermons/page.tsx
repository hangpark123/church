import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getSermons, Sermon } from '@/lib/data';
import { Play, User, Calendar } from 'lucide-react';

const CATEGORIES: Array<Sermon['category']> = ['주일설교', '오후예배설교', '새벽기도설교'];

function SermonCard({ sermon }: { sermon: Sermon }) {
  return (
    <div className="bg-white rounded-2xl border overflow-hidden transition-all duration-200 hover:shadow-md" style={{ borderColor: '#E2E8F0' }}>
      {/* Thumbnail */}
      <div className="relative aspect-video flex items-center justify-center" style={{ backgroundColor: '#EDE9FE' }}>
        {sermon.youtubeId ? (
          <a
            href={`https://www.youtube.com/watch?v=${sermon.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center group cursor-pointer"
          >
            <img
              src={`https://img.youtube.com/vi/${sermon.youtubeId}/hqdefault.jpg`}
              alt={sermon.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110" style={{ backgroundColor: '#7C3AED' }}>
                <Play size={24} color="white" fill="white" />
              </div>
            </div>
          </a>
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <Play size={32} style={{ color: '#A78BFA' }} />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-bold mb-3 line-clamp-2" style={{ color: '#1E1B4B' }}>{sermon.title}</h3>
        <p className="text-xs line-clamp-2 mb-4" style={{ color: '#64748B' }}>{sermon.description}</p>
        <div className="flex items-center gap-4 text-xs" style={{ color: '#94A3B8' }}>
          <span className="flex items-center gap-1"><User size={12} /> {sermon.preacher}</span>
          <span className="flex items-center gap-1"><Calendar size={12} /> {sermon.date}</span>
        </div>
        {sermon.youtubeId && (
          <a
            href={`https://www.youtube.com/watch?v=${sermon.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors duration-200"
            style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}
          >
            <Play size={14} />
            영상 보기
          </a>
        )}
      </div>
    </div>
  );
}

export default function SermonsPage() {
  const allSermons = getSermons();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Page Header */}
        <div className="py-14 text-center" style={{ background: 'linear-gradient(135deg, #FAF5FF, #F3E8FF)' }}>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#1E1B4B' }}>설교 다시보기</h1>
          <p className="text-sm" style={{ color: '#64748B' }}>은혜로운 말씀을 다시 만나보세요</p>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex flex-col gap-14">
            {CATEGORIES.map(category => {
              const filtered = allSermons.filter(s => s.category === category);
              const latest = filtered[0];

              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="w-1 h-7 rounded-full inline-block" style={{ backgroundColor: '#7C3AED' }} />
                      <h2 className="text-xl font-bold" style={{ color: '#1E1B4B' }}>{category}</h2>
                    </div>
                    <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
                      최신 설교
                    </span>
                  </div>

                  {latest ? (
                    <div className="max-w-sm">
                      <SermonCard sermon={latest} />
                    </div>
                  ) : (
                    <div className="py-12 text-center rounded-2xl border border-dashed" style={{ borderColor: '#E2E8F0' }}>
                      <p className="text-sm" style={{ color: '#94A3B8' }}>아직 등록된 설교가 없습니다.</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
