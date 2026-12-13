export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  quote: string;
  speaker: string;
  film: string;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.1,
    hide: 0.3,
    quote: "گاهی باید قبل از این‌که راه‌رفتن یاد بگیری، بدوی.",
    speaker: "تونی استارک",
    film: "آیرون‌من — ۲۰۰۸",
  },
  {
    id: "d2",
    show: 0.35,
    hide: 0.55,
    quote: "نابغه. میلیاردر. خوش‌گذران. بشردوست.",
    speaker: "تونی استارک",
    film: "انتقام‌جویان — ۲۰۱۲",
  },
  {
    id: "d3",
    show: 0.6,
    hide: 0.8,
    quote: "بخشی از مسیر، پایان آن است.",
    speaker: "تونی استارک",
    film: "انتقام‌جویان: پایان بازی — ۲۰۱۹",
  },
];

export const HERO_TEXT_FADE_END = 0.08;
