import Link from 'next/link';
import { getPosts } from '@/lib/data';
import { deletePost } from '@/lib/actions';
import { ArrowLeft, Trash2, Heart, MessageCircle, Calendar } from 'lucide-react';

export default function AdminPostsPage() {
  const posts = getPosts();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F7FF' }}>
      <header className="bg-white border-b" style={{ borderColor: '#E2E8F0' }}>
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2 text-sm cursor-pointer transition-colors duration-200" style={{ color: '#64748B' }}>
            <ArrowLeft size={16} /> 대시보드
          </Link>
          <span style={{ color: '#E2E8F0' }}>/</span>
          <span className="text-sm font-semibold" style={{ color: '#1E1B4B' }}>커뮤니티 관리</span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-base font-bold mb-4" style={{ color: '#1E1B4B' }}>
          게시글 목록 ({posts.length})
        </h2>
        <div className="flex flex-col gap-3">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl border p-5 flex items-start justify-between gap-4" style={{ borderColor: '#E2E8F0' }}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>{post.category}</span>
                  <span className="text-xs" style={{ color: '#94A3B8' }}>{post.author}</span>
                  <span className="flex items-center gap-0.5 text-xs" style={{ color: '#94A3B8' }}>
                    <Calendar size={10} /> {post.date}
                  </span>
                </div>
                <p className="font-semibold text-sm mb-1 truncate" style={{ color: '#1E1B4B' }}>{post.title}</p>
                <p className="text-xs line-clamp-1 mb-2" style={{ color: '#64748B' }}>{post.content}</p>
                <div className="flex items-center gap-3 text-xs" style={{ color: '#94A3B8' }}>
                  <span className="flex items-center gap-1"><Heart size={11} /> {post.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle size={11} /> {post.comments}</span>
                </div>
              </div>
              <form action={deletePost.bind(null, post.id)}>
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

          {posts.length === 0 && (
            <div className="py-14 text-center rounded-2xl border border-dashed" style={{ borderColor: '#E2E8F0' }}>
              <p className="text-sm" style={{ color: '#94A3B8' }}>등록된 게시글이 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
