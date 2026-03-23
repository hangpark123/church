import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MapPin, Heart, Star, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Page Header */}
        <div className="py-14 text-center" style={{ background: 'linear-gradient(135deg, #FAF5FF, #F3E8FF)' }}>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#1E1B4B' }}>교회 소개</h1>
          <p className="text-sm" style={{ color: '#64748B' }}>열린교회를 소개합니다</p>
        </div>

        {/* 인사말 */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
              목사 인사말
            </span>
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-12 border" style={{ borderColor: '#E2E8F0' }}>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 mx-auto md:mx-0">
                <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}>
                  김
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold mb-1" style={{ color: '#1E1B4B' }}>김○○ 담임목사</h2>
                <p className="text-sm mb-5" style={{ color: '#7C3AED' }}>열린교회 담임</p>
                <blockquote className="text-base leading-relaxed" style={{ color: '#475569' }}>
                  <p className="mb-4">
                    열린교회에 오신 것을 진심으로 환영합니다.
                  </p>
                  <p className="mb-4">
                    우리 교회는 모든 세대가 함께 어우러져 하나님을 예배하고,
                    서로 사랑하며 세상을 향해 나아가는 공동체입니다.
                    특히 청년과 학생들이 신앙의 뿌리를 내리고 건강하게 성장할 수 있도록
                    늘 함께하겠습니다.
                  </p>
                  <p>
                    어떤 분이든 환영합니다.
                    처음 교회를 방문하시는 분도, 오랜 신앙생활을 하신 분도
                    모두 함께 이 공동체에서 하나님의 사랑을 경험하시길 바랍니다.
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* 핵심 가치 */}
        <section className="py-16" style={{ backgroundColor: '#F8F7FF' }}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
                핵심 가치
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-bold" style={{ color: '#1E1B4B' }}>우리가 추구하는 것</h2>
            </div>

            <div className="text-center mb-10 p-6 rounded-2xl" style={{ backgroundColor: '#EDE9FE' }}>
              <p className="text-lg md:text-xl font-bold" style={{ color: '#5B21B6' }}>
                표어: &ldquo;사랑으로 하나 되어, 세상을 향해 나아가자&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Heart size={28} />,
                  title: '사랑',
                  desc: '하나님의 사랑을 받고 그 사랑을 이웃에게 나누는 공동체를 지향합니다.',
                  color: '#7C3AED',
                  bg: '#F3E8FF',
                },
                {
                  icon: <Users size={28} />,
                  title: '공동체',
                  desc: '세대를 넘어 모두가 하나 되는 따뜻한 교회 공동체를 만들어 갑니다.',
                  color: '#5B21B6',
                  bg: '#EDE9FE',
                },
                {
                  icon: <Star size={28} />,
                  title: '성장',
                  desc: '말씀과 기도로 영적 성장을 이루고, 성숙한 그리스도인이 되도록 돕습니다.',
                  color: '#CA8A04',
                  bg: '#FEF3C7',
                },
              ].map(item => (
                <div key={item.title} className="bg-white rounded-2xl p-7 border" style={{ borderColor: '#E2E8F0' }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: item.bg, color: item.color }}>
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#1E1B4B' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 오시는 길 */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
              오시는 길
            </span>
            <h2 className="mt-4 text-2xl font-bold" style={{ color: '#1E1B4B' }}>찾아오시는 방법</h2>
          </div>

          {/* 카카오맵 embed */}
          <div className="rounded-2xl overflow-hidden border mb-6" style={{ borderColor: '#E2E8F0', height: '360px' }}>
            <iframe
              src="https://map.kakao.com/link/map/열린교회,37.6762,127.0471/embed"
              width="100%"
              height="100%"
              style={{ border: 'none' }}
              title="교회 위치 지도"
            />
          </div>

          <div className="bg-white rounded-2xl p-6 border" style={{ borderColor: '#E2E8F0' }}>
            <div className="flex items-start gap-3 mb-4">
              <MapPin size={20} className="flex-shrink-0 mt-0.5" style={{ color: '#7C3AED' }} />
              <div>
                <p className="font-semibold mb-1" style={{ color: '#1E1B4B' }}>주소</p>
                <p className="text-sm" style={{ color: '#64748B' }}>서울시 도봉구 도당로 118 거성학마을아파트상가 2층</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t" style={{ borderColor: '#E2E8F0' }}>
              <div>
                <p className="text-xs font-semibold mb-2" style={{ color: '#7C3AED' }}>지하철</p>
                <p className="text-sm" style={{ color: '#64748B' }}>1호선 도봉역 2번 출구에서 도보 10분</p>
              </div>
              <div>
                <p className="text-xs font-semibold mb-2" style={{ color: '#7C3AED' }}>버스</p>
                <p className="text-sm" style={{ color: '#64748B' }}>거성학마을 정류장 하차 후 도보 1분</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
