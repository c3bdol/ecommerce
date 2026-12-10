import { assetUrl } from '../lib/asset';
import type { BookItem } from '../types/fasl';

interface BookCoverArtProps {
  title: string;
  arabicTitle?: string;
  author: string;
  badge?: string;
  coverStyle: BookItem['coverStyle'];
  coverImage?: string;
  compact?: boolean;
  className?: string;
}

const THEME_STYLES: Record<
  BookItem['coverStyle'],
  { bg: string; title: string; sub: string; badgeBg: string; badgeText: string }
> = {
  emerald: {
    bg: 'bg-[#1e4d3b]',
    title: 'text-white',
    sub: 'text-[#8cbda6]',
    badgeBg: 'bg-[rgba(230,226,217,0.18)]',
    badgeText: 'text-[#8cbda6]',
  },
  marigold: {
    bg: 'bg-[#fdbf40]',
    title: 'text-[#5e4200]',
    sub: 'text-[#6f4e00]',
    badgeBg: 'bg-[rgba(253,249,240,0.65)]',
    badgeText: 'text-[#5e4200]',
  },
  obsidian: {
    bg: 'bg-[#2a271f]',
    title: 'text-[#fdf9f0]',
    sub: 'text-[#d1c7b2]',
    badgeBg: 'bg-[rgba(255,255,255,0.12)]',
    badgeText: 'text-[#fdbf40]',
  },
  forest: {
    bg: 'bg-[#013626]',
    title: 'text-white',
    sub: 'text-[#a6f4bd]',
    badgeBg: 'bg-[rgba(166,244,189,0.16)]',
    badgeText: 'text-[#a6f4bd]',
  },
  parchment: {
    bg: 'bg-[#e6e2d9]',
    title: 'text-[#013626]',
    sub: 'text-[#414944]',
    badgeBg: 'bg-white/75',
    badgeText: 'text-[#1e4d3b]',
  },
  leather: {
    bg: 'bg-[#5c3a21]',
    title: 'text-[#fdf9f0]',
    sub: 'text-[#ffdea8]',
    badgeBg: 'bg-[rgba(255,222,168,0.18)]',
    badgeText: 'text-[#ffdea8]',
  },
};

export function BookCoverArt({
  title,
  arabicTitle,
  author,
  badge,
  coverStyle,
  coverImage,
  compact = false,
  className = '',
}: BookCoverArtProps) {
  const theme = THEME_STYLES[coverStyle] || THEME_STYLES.emerald;

  if (coverImage) {
    return (
      <div className={`relative overflow-hidden rounded-[8px] bg-[#f1eee5] ${className}`}>
        <img
          src={assetUrl(coverImage)}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-[8px] shadow-[inset_0px_2px_4px_rgba(0,0,0,0.08)] ${theme.bg} ${
        compact ? 'p-3' : 'p-4'
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.8px] ${theme.sub}`}
        >
          {badge || 'FASL EDITION'}
        </span>
      </div>

      <div className="my-auto py-1">
        {arabicTitle && (
          <p
            dir="rtl"
            className={`font-editorial font-bold leading-snug ${
              compact ? 'text-[14px]' : 'text-[20px]'
            } ${theme.title}`}
          >
            {arabicTitle}
          </p>
        )}
        <p
          className={`font-editorial font-bold leading-snug ${
            compact ? 'text-[12px] line-clamp-2' : 'text-[17px] line-clamp-2'
          } ${theme.title}`}
        >
          {title}
        </p>
        <p className={`mt-1 text-[11px] font-medium ${theme.sub} line-clamp-1`}>
          {author}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${theme.badgeBg} ${theme.badgeText}`}
        >
          Verified Print
        </span>
      </div>
    </div>
  );
}
