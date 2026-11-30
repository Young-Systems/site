interface PublishablePost {
  draft: boolean;
  publishedAt: Date;
  publishAt?: Date;
}

export function isPostPublished(data: PublishablePost, now = new Date()) {
  if (import.meta.env.PUBLIC_SITE_PREVIEW === 'true') return !data.draft;
  if (data.draft) return false;
  return (data.publishAt ?? data.publishedAt) <= now;
}
