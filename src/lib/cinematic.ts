export const CINE_FRAME_COUNT = 169;

export const cineFramePath = (n: number) =>
  `/frames2/frame_${String(n).padStart(4, "0")}.jpg`;

export type Beat = {
  id: string;
  show: number;
  hide: number;
  label: string;
  quote: string;
  speaker: string;
  film: string;
};

export const BEATS: Beat[] = [
  {
    id: "b1",
    show: 0.1,
    hide: 0.3,
    label: "۰۱ — احتراق",
    quote: "آره، من می‌توانم پرواز کنم.",
    speaker: "تونی استارک",
    film: "آیرون‌من — ۲۰۰۸",
  },
  {
    id: "b2",
    show: 0.35,
    hide: 0.55,
    label: "۰۲ — همگام‌سازی",
    quote: "من و زره یکی هستیم.",
    speaker: "تونی استارک",
    film: "آیرون‌من ۳ — ۲۰۱۳",
  },
  {
    id: "b3",
    show: 0.6,
    hide: 0.8,
    label: "۰۳ — پیامد",
    quote: "مسئله این نیست که چقدر از دست دادیم؛ مسئله این است که چقدر باقی مانده.",
    speaker: "تونی استارک",
    film: "انتقام‌جویان: پایان بازی — ۲۰۱۹",
  },
];

export const CINE_INTRO_FADE_END = 0.08;
