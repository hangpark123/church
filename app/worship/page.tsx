import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Clock, Calendar, Info } from 'lucide-react';

const worshipSchedule = [
  {
    day: '주일 예배',
    services: [
      { name: '1부 예배', time: '오전 9:30', location: '본당', note: '전 연령' },
      { name: '2부 예배', time: '오전 11:00', location: '본당', note: '전 연령' },
      { name: '오후 예배', time: '오후 2:00', location: '본당', note: '전 연령' },
    ],
  },
  {
    day: '주중 예배',
    services: [
      { name: '새벽 기도회', time: '오전 5:30', location: '본당', note: '월~토' },
      { name: '수요 예배', time: '오후 7:30', location: '본당', note: '전 연령' },
      { name: '금요 기도회', time: '오후 8:00', location: '소예배실', note: '청년 중심' },
    ],
  },
  {
    day: '부서 예배',
    services: [
      { name: '청년부 예배', time: '주일 오후 3:00', location: '청년부실', note: '20~30대' },
      { name: '학생부 예배', time: '주일 오전 11:00', location: '교육관', note: '중·고등학생' },
      { name: '어린이 예배', time: '주일 오전 11:00', location: '유아실', note: '7~13세' },
    ],
  },
];

export default function WorshipPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Page Header */}
        <div className="py-14 text-center" style={{ background: 'linear-gradient(135deg, #FAF5FF, #F3E8FF)' }}>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#1E1B4B' }}>예배 안내</h1>
          <p className="text-sm" style={{ color: '#64748B' }}>함께하는 예배에 초대합니다</p>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-16">
          {/* 안내 메시지 */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-10" style={{ backgroundColor: '#EDE9FE' }}>
            <Info size={18} className="flex-shrink-0 mt-0.5" style={{ color: '#7C3AED' }} />
            <p className="text-sm" style={{ color: '#5B21B6' }}>
              예배 시간은 교회 사정에 따라 변경될 수 있습니다. 방문 전 교회 소식 게시판을 확인해 주세요.
            </p>
          </div>

          {/* 예배 시간표 */}
          <div className="flex flex-col gap-8">
            {worshipSchedule.map(group => (
              <div key={group.day}>
                <div className="flex items-center gap-2 mb-4">
                  <Calendar size={18} style={{ color: '#7C3AED' }} />
                  <h2 className="text-lg font-bold" style={{ color: '#1E1B4B' }}>{group.day}</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {group.services.map(service => (
                    <div
                      key={service.name}
                      className="bg-white rounded-2xl p-5 border transition-all duration-200 hover:shadow-md"
                      style={{ borderColor: '#E2E8F0' }}
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: '#F3E8FF' }}>
                        <Clock size={18} style={{ color: '#7C3AED' }} />
                      </div>
                      <h3 className="font-bold mb-1" style={{ color: '#1E1B4B' }}>{service.name}</h3>
                      <p className="text-2xl font-bold mb-2" style={{ color: '#7C3AED' }}>{service.time}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#5B21B6' }}>
                          {service.location}
                        </span>
                        <span className="text-xs" style={{ color: '#94A3B8' }}>{service.note}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 처음 방문자 안내 */}
          <div className="mt-14 rounded-3xl p-8 text-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', color: 'white' }}>
            <h3 className="text-xl font-bold mb-3">처음 방문하시나요?</h3>
            <p className="text-sm mb-5" style={{ color: '#DDD6FE' }}>
              주일 2부 예배(오전 11시)가 처음 방문하시기에 가장 적합합니다.<br />
              예배 후 담당자가 안내해 드립니다.
            </p>
            <a
              href="/about"
              className="inline-block px-6 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-colors duration-200"
              style={{ backgroundColor: 'white', color: '#7C3AED' }}
            >
              오시는 길 확인하기
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
