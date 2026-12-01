import snapshot from './social-posts.json';

export interface SocialPost {
  id: string;
  text: string;
  publishedAt: string;
  url: string;
  image: { url: string; alt: string } | null;
}
export const socialPosts: SocialPost[] = snapshot.posts;
export function socialPostTitle(text: string) {
  const first = text.split('\n').find(line => line.trim()) || 'Young Systems update';
  return first.length > 160 ? first.slice(0, 157).trimEnd() + '…' : first;
}
