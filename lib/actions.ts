'use server';

import { revalidatePath } from 'next/cache';
import {
  getAnnouncements, saveAnnouncements,
  getSermons, saveSermons,
  getPosts, savePosts,
  Announcement, Sermon, Post
} from './data';

// ─── Announcements ───────────────────────────────────────────
export async function createAnnouncement(formData: FormData) {
  const announcements = getAnnouncements();
  const newItem: Announcement = {
    id: Date.now().toString(),
    title: formData.get('title') as string,
    content: formData.get('content') as string,
    date: new Date().toISOString().split('T')[0],
    category: formData.get('category') as string,
    pinned: formData.get('pinned') === 'true',
  };
  saveAnnouncements([newItem, ...announcements]);
  revalidatePath('/news');
  revalidatePath('/admin/announcements');
}

export async function deleteAnnouncement(id: string) {
  const announcements = getAnnouncements().filter(a => a.id !== id);
  saveAnnouncements(announcements);
  revalidatePath('/news');
  revalidatePath('/admin/announcements');
}

export async function updateAnnouncement(id: string, formData: FormData) {
  const announcements = getAnnouncements().map(a =>
    a.id === id
      ? {
          ...a,
          title: formData.get('title') as string,
          content: formData.get('content') as string,
          category: formData.get('category') as string,
          pinned: formData.get('pinned') === 'true',
        }
      : a
  );
  saveAnnouncements(announcements);
  revalidatePath('/news');
  revalidatePath('/admin/announcements');
}

// ─── Sermons ─────────────────────────────────────────────────
export async function createSermon(formData: FormData) {
  const sermons = getSermons();
  const newItem: Sermon = {
    id: Date.now().toString(),
    title: formData.get('title') as string,
    preacher: formData.get('preacher') as string,
    date: formData.get('date') as string,
    category: formData.get('category') as '주일설교' | '오후예배설교' | '새벽기도설교',
    youtubeId: formData.get('youtubeId') as string,
    description: formData.get('description') as string,
    thumbnail: formData.get('thumbnail') as string || '',
  };
  saveSermons([newItem, ...sermons]);
  revalidatePath('/sermons');
  revalidatePath('/admin/sermons');
}

export async function deleteSermon(id: string) {
  const sermons = getSermons().filter(s => s.id !== id);
  saveSermons(sermons);
  revalidatePath('/sermons');
  revalidatePath('/admin/sermons');
}

// ─── Posts ───────────────────────────────────────────────────
export async function createPost(formData: FormData) {
  const posts = getPosts();
  const newItem: Post = {
    id: Date.now().toString(),
    title: formData.get('title') as string,
    author: formData.get('author') as string,
    date: new Date().toISOString().split('T')[0],
    content: formData.get('content') as string,
    likes: 0,
    comments: 0,
    category: formData.get('category') as string,
  };
  savePosts([newItem, ...posts]);
  revalidatePath('/community');
  revalidatePath('/');
}

export async function deletePost(id: string) {
  const posts = getPosts().filter(p => p.id !== id);
  savePosts(posts);
  revalidatePath('/community');
  revalidatePath('/');
  revalidatePath('/admin');
}
