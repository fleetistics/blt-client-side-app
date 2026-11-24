import { v4 as uuidv4 } from 'uuid';
import { MediaType, type UploadedMediaDto } from '@/app.Commons/dataLayer/model/uploadedMediaDto';

/** Session context only stores a plain display URL for a photo; MediaSelector needs UploadedMediaDto[]. */
export function urlToMedia(url: string | null | undefined): UploadedMediaDto[] {
  if (!url) return [];
  return [{ Id: null as any, Guid: uuidv4(), Url: url, PreviewUrl: url, MediaType: MediaType.Image, GroupKey: null as any }];
}

/** Inverse of urlToMedia: pulls the plain display URL back out after a MediaSelector-backed form submits. */
export function mediaToUrl(items: UploadedMediaDto[] | null | undefined): string | null {
  const first = items?.[0];
  if (!first) return null;
  return first.PreviewUrl || first.Url || null;
}

export function mediaListToUrls(items: UploadedMediaDto[] | null | undefined): string[] {
  return (items ?? []).map((m) => m.PreviewUrl || m.Url).filter(Boolean) as string[];
}
