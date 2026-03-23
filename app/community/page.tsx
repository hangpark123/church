import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getPosts } from '@/lib/data';
import { createPost } from '@/lib/actions';
import { Heart, MessageCircle, Calendar, PenLine } from 'lucide-react';

const CATEGORIES = ['나눔', '기도', '청년부', '공지', '기타'];

export default function CommunityPage() {
  const posts = getPosts();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Page Header */}
        <div className="py-14 text-center" style={{ background: 'linear-gradient(135deg, #FAF5FF, #F3E8FF)' }}>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#1E1B4B' }}>커뮤니티</h1>
          <p className="text-sm" style={{ color: '#64748B' }}>성도님들과 함께 나눠요</p>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-16">
          {/* 글쓰기 폼 */}
          <div className="bg-white rounded-2xl border p-6 mb-8" style={{ borderColor: '#E2E8F0' }}>
            <h2 className="font-bold mb-4 flex items-center gap-2" style={{ color: '#1E1B4B' }}>
              <PenLine size={18} style={{ color: '#7C3AED' }} /> 글 남기기
            </h2>
            <form action={createPost} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="author" className="block text-xs font-medium mb-1" style={{ color: '#475569' }}>작성자</label>
                  <input
                    id="author"
                    name="author"
                    type="text"
                    required
                    placeholder="이름"
                    className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors duration-200 focus:border-violet-400"
                    style={{ borderColor: '#E2E8F0', color: '#1E1B4B', backgroundColor: '#FAFAFA' }}
                  />
                </div>
                <div>
                  <label htmlFor="category" className="block text-xs font-medium mb-1" style={{ color: '#475569' }}>카테고리</label>
                  <select
                    id="category"
                    name="category"
                    required
                    className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors duration-200 cursor-pointer"
                    style={{ borderColor: '#E2E8F0', color: '#1E1B4B', backgroundColor: '#FAFAFA' }}
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="title" className="block text-xs font-medium mb-1" style={{ color: '#475569' }}>제목</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  placeholder="제목을 입력하세요"
                  className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors duration-200 focus:border-violet-400"
                  style={{ borderColor: '#E2E8F0', color: '#1E1B4B', backgroundColor: '#FAFAFA' }}
                />
              </div>
              <div>
                <label htmlFor="content" className="block text-xs font-medium mb-1" style={{ color: '#475569' }}>내용</label>
                <textarea
                  id="content"
                  name="content"
                  required
                  rows={3}
                  placeholder="나누고 싶은 이야기를 써주세요"
                  className="w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors duration-200 resize-none focus:border-violet-400"
                  style={{ borderColor: '#E2E8F0', color: '#1E1B4B', backgroundColor: '#FAFAFA' }}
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

          {/* 게시글 목록 */}
          <div className="flex flex-col gap-4">
            {posts.map(post => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border p-5 transition-all duration-200 hover:shadow-md"
                style={{ borderColor: '#E2E8F0' }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold" style={{ color: '#1E1B4B' }}>{post.title}</h3>
                  <span className="text-xs px-2.5 py-1 rounded-full flex-shrink-0" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
                    {post.category}
                  </span>
                </div>
                <p className="text-sm leading-relaxed mb-4 line-clamp-3" style={{ color: '#475569' }}>{post.content}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: '#A78BFA' }}>
                      {post.author[0]}
                    </div>
                    <div>
                      <span className="text-xs font-medium" style={{ color: '#1E1B4B' }}>{post.author}</span>
                      <span className="flex items-center gap-1 text-xs" style={{ color: '#94A3B8' }}>
                        <Calendar size={10} /> {post.date}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs" style={{ color: '#94A3B8' }}>
                    <span className="flex items-center gap-1">
                      <Heart size={13} /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle size={13} /> {post.comments}
                    </span>
                  </div>
                </div>
              </article>
            ))}

            {posts.length === 0 && (
              <div className="py-20 text-center rounded-2xl border border-dashed" style={{ borderColor: '#E2E8F0' }}>
                <p className="text-sm" style={{ color: '#94A3B8' }}>아직 게시글이 없습니다. 첫 글을 남겨보세요!</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
