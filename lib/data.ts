import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
  pinned: boolean;
}

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  date: string;
  category: '주일설교' | '오후예배설교' | '새벽기도설교';
  youtubeId: string;
  description: string;
  thumbnail: string;
}

export interface Post {
  id: string;
  title: string;
  author: string;
  date: string;
  content: string;
  likes: number;
  comments: number;
  category: string;
}

function readJson<T>(filename: string): T[] {
  const filePath = path.join(dataDir, filename);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

function writeJson<T>(filename: string, data: T[]): void {
  const filePath = path.join(dataDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function getAnnouncements(): Announcement[] {
  return readJson<Announcement>('announcements.json');
}

export function saveAnnouncements(data: Announcement[]): void {
  writeJson('announcements.json', data);
}

export function getSermons(): Sermon[] {
  return readJson<Sermon>('sermons.json');
}

export function saveSermons(data: Sermon[]): void {
  writeJson('sermons.json', data);
}

export function getPosts(): Post[] {
  return readJson<Post>('posts.json');
}

export function savePosts(data: Post[]): void {
  writeJson('posts.json', data);
}
