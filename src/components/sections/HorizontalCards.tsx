"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Lightning,
  ShieldCheck,
  Cpu,
  FlyingSaucer,
  Atom,
  Sparkle,
  X,
  CornersOut,
} from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { HudFrame } from "@/components/ui/HudFrame";
import { TextReveal, GlowingText } from "@/components/ui/AnimatedText";

type CardData = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  details: string[];
  stats: { label: string; value: string }[];
  icon: typeof Lightning;
  accentColor: string;
  gradient: string;
};

const CARDS: CardData[] = [
  {
    id: "card-1",
    code: "فناوری // ۰۰۱",
    title: "راکتور قوسی نسخه ۲",
    subtitle: "هسته هم‌جوشی سرد با عنصر جدید",
    category: "منبع انرژی",
    description:
      "در یک شتاب‌دهنده ذرات ساخته شد و پالادیوم را با عنصری جدید و غیرسمی جایگزین کرد که می‌تواند خروجی انرژی پیوسته ۳.۴ گیگاژول بر ثانیه ارائه دهد.",
    details: [
      "بدون انتشار تشعشع مضر",
      "بطری مغناطیسی تثبیت‌شده با ویبرانیوم",
      "انرژی نامحدود برای پرواز زره و آرایه رانشگر",
      "هندسه هسته مثلثی با مهار کوانتومی",
    ],
    stats: [
      { label: "خروجی انرژی", value: "۳.۴ گیگاژول/ث" },
      { label: "دمای هسته", value: "۱٬۴۲۰ کلوین" },
      { label: "بازدهی", value: "۹۹.۹۸٪" },
    ],
    icon: Atom,
    accentColor: "#00F0FF",
    gradient: "from-cyan-500/25 via-sky-500/10 to-transparent",
  },
  {
    id: "card-2",
    code: "تسلیحات // ۰۰۲",
    title: "پرتوهای رانشگر",
    subtitle: "پیشرانه‌های پلاسمای هدایت‌شده فازی",
    category: "پرواز و تسلیحات",
    description:
      "دو شتاب‌دهنده ذرات کف دست که تثبیت پرواز، مانور رانشی و پرتاب‌های انرژی متمرکز با چگالی بالا را فراهم می‌کنند.",
    details: [
      "چرخه تخلیه زیر یک میلی‌ثانیه",
      "تمرکز تطبیقی پرتو از پالس غیرکشنده تا لیزر نفوذکننده در بدنه",
      "هدف‌گیری هوشمند یکپارچه از طریق جارویس",
      "ضریب تمرکز ابریونی‌بیم سینه",
    ],
    stats: [
      { label: "حداکثر نیرو", value: "۱۲٬۰۰۰ نیوتون" },
      { label: "سرعت تخلیه", value: "ماخ ۸.۵" },
      { label: "هدف‌گیری", value: "نمایشگر عصبی" },
    ],
    icon: Lightning,
    accentColor: "#D4A22F",
    gradient: "from-amber-500/25 via-yellow-500/10 to-transparent",
  },
  {
    id: "card-3",
    code: "سنگین // ۰۰۳",
    title: "مارک ۴۴ هالک‌باستر",
    subtitle: "فرود مداری و محفظه سنگین",
    category: "محفظه تاکتیکی",
    description:
      "با همکاری دکتر بروس بنر طراحی شد. از ایستگاه ماهواره‌ای ورونیکا مستقر می‌شود تا اسکلت بیرونی عظیمی بسازد که قادر به مهار تهدیدهای شدید است.",
    details: [
      "ماژول استقرار مداری با مونتاژ خودکار در میدان",
      "بازوهای رانشگر چکش‌کوبنده مستقل و مهارکننده‌های قفس",
      "تحویل خودکار اندام‌های جایگزین متعدد در نبرد",
      "دو راکتور قوسی برای توزیع بار شدید",
    ],
    stats: [
      { label: "وزن", value: "۷۸.۵ تن" },
      { label: "رده زره", value: "تیتانیوم-طلا کلاس IV" },
      { label: "تعداد راکتور", value: "۱۱ هسته" },
    ],
    icon: ShieldCheck,
    accentColor: "#EF4444",
    gradient: "from-red-500/25 via-rose-500/10 to-transparent",
  },
  {
    id: "card-4",
    code: "نانو // ۰۰۴",
    title: "ماتریس نانوتکنولوژی مایع",
    subtitle: "زره خودترمیم زیرمیکرونی",
    category: "مواد پیشرفته",
    description:
      "نانوذرات طلا-تیتانیوم زیرمیکرونی که داخل محفظه سینه تونی استارک ذخیره می‌شوند و فوراً به ابزار، سلاح و سپر تبدیل می‌شوند.",
    details: [
      "تغییر شکل فوری سلاح (تیغه‌های انرژی، سپر، توپ)",
      "بازسازی خودکار نانوذرات خودترمیم",
      "آب‌بندی اتمسفری برای فعالیت‌های فضایی",
      "تأخیر صفر در استقرار تحت فشار فیزیکی فعال",
    ],
    stats: [
      { label: "زمان استقرار", value: "۰.۴ ثانیه" },
      { label: "تعداد نانوذرات", value: "۴.۸ تریلیون" },
      { label: "استحکام کششی", value: "۴۲۰ گیگاپاسکال" },
    ],
    icon: Sparkle,
    accentColor: "#A855F7",
    gradient: "from-purple-500/25 via-fuchsia-500/10 to-transparent",
  },
  {
    id: "card-5",
    code: "هوش مصنوعی // ۰۰۵",
    title: "هوش مصنوعی عصبی فرایدی",
    subtitle: "دستیار تاکتیکی میدان نبرد",
    category: "ماتریس هوش",
    description:
      "رابط دستیار نسل جدید که جای جارویس را گرفت؛ الگوهای رزمی دشمن را تحلیل می‌کند و توزیع توان را به‌صورت خودکار بهینه می‌کند.",
    details: [
      "محاسبه پیش‌بینانه مسیر رزمی",
      "اسکن آسیب‌پذیری نقاط ضعف ساختاری",
      "اتصال مستقیم ماهواره‌ای و شبکه جهانی ماهواره‌های استارک",
      "پروتکل خودکار پشتیبانی حیات اضطراری",
    ],
    stats: [
      { label: "توان پردازشی", value: "۸۸.۴ اگزافلاپس" },
      { label: "تأخیر", value: "۰.۰۰۲ میلی‌ثانیه" },
      { label: "سطح امنیتی", value: "کلاس Ω" },
    ],
    icon: Cpu,
    accentColor: "#10B981",
    gradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
  },
  {
    id: "card-6",
    code: "پایان بازی // ۰۰۶",
    title: "دستکش ویبرانیوم",
    subtitle: "مجرای هدایت انرژی کیهانی",
    category: "مهار آسمانی",
    description:
      "دستکش بی‌نهایت نانوتکنولوژی که در زره مارک ۸۵ ادغام شده و برای مکش و تثبیت انرژی کیهانی از میان هر شش سنگ مهندسی شده است.",
    details: [
      "مجرای تغییر مسیر انرژی ویبرانیوم",
      "مکانیزم قفل انتخابی تلنگر سنگ‌ها",
      "بازنویسی اضطراری زره برای محافظت از اندام‌های حیاتی خلبان",
      "چاه‌های اتلاف حرارت پراکندگی تشعشع کیهانی",
    ],
    stats: [
      { label: "ظرفیت انرژی", value: "بی‌نهایت" },
      { label: "ماده اصلی", value: "شبکه نانوی ویبرانیوم" },
      { label: "وضعیت", value: "افسانه‌ای" },
    ],
    icon: FlyingSaucer,
    accentColor: "#F59E0B",
    gradient: "from-amber-500/30 via-yellow-500/15 to-transparent",
  },
  {
    id: "card-7",
    code: "دفاع // ۰۰۷",
    title: "سپر ماتریس انرژی",
    subtitle: "سد شکست نور شش‌ضلعی قابل استقرار",
    category: "سپر دفاعی",
    description:
      "سپر ماتریس رانشگر نور جامد که از محفظه ساعد مستقر می‌شود و ضربات جنبشی را جذب و انرژی را در میراکننده‌های زیراتمی توزیع می‌کند.",
    details: [
      "شبکه انرژی نور جامد شش‌ضلعی",
      "انحراف پرتابه‌های جنبشی پرسرعت",
      "استقرار اضطراری آنی",
      "بدون تأثیر وزنی بر مانورپذیری زره",
    ],
    stats: [
      { label: "امتیاز انحراف", value: "۹۹.۸٪" },
      { label: "سرعت استقرار", value: "۰.۰۱ ثانیه" },
      { label: "مصرف انرژی", value: "تطبیقی" },
    ],
    icon: ShieldCheck,
    accentColor: "#3B82F6",
    gradient: "from-blue-500/25 via-sky-500/10 to-transparent",
  },
  {
    id: "card-8",
    code: "مهمات // ۰۰۸",
    title: "ریزموشک‌های هوشمند",
    subtitle: "مهمات جنبشی نصب‌شده روی شانه",
    category: "حمله تاکتیکی",
    description:
      "ریزموشک‌های ضدزره با چگالی بالا مجهز به هدایت لیزری و ماژول‌های هدف‌گیری هوشمند شناسایی دوست یا دشمن.",
    details: [
      "آرایه پرتاب بالارونده روی شانه",
      "کلاهک‌های جنبشی خودهدایت",
      "ردیابی هدف یکپارچه از طریق جارویس",
      "ردیابی هم‌زمان چند هدف",
    ],
    stats: [
      { label: "محموله", value: "۱۲ کلاهک" },
      { label: "برد", value: "۳.۵ کیلومتر" },
      { label: "قفل هدف", value: "چندهدفی" },
    ],
    icon: Lightning,
    accentColor: "#E11D48",
    gradient: "from-rose-500/25 via-red-500/10 to-transparent",
  },
  {
    id: "card-9",
    code: "عصبی // ۰۰۹",
    title: "هسته جارویس",
    subtitle: "سیستم فوق‌العاده باهوش",
    category: "ماتریس اصلی هوش مصنوعی",
    description:
      "دستیار هوش مصنوعی اصلی تونی استارک که تله‌متری زره، خطرهای محیطی، کنترل پرواز و امنیت خانه را مدیریت می‌کند.",
    details: [
      "گفت‌وگوی صوتی با زبان طبیعی",
      "پاسخ خودکار به تهدید و لینک عیب‌یابی",
      "همگام‌سازی لحظه‌ای با ماهواره‌های مداری",
      "رابط مستقیم امواج مغزی خلبان با لینک عصبی",
    ],
    stats: [
      { label: "سرعت عصبی", value: "زیرمیلی‌ثانیه" },
      { label: "حافظه هسته", value: "نامحدود" },
      { label: "وضعیت", value: "افسانه‌ای" },
    ],
    icon: Cpu,
    accentColor: "#6366F1",
    gradient: "from-indigo-500/25 via-purple-500/10 to-transparent",
  },
];

export function HorizontalCards() {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);
  const [scrollDistance, setScrollDistance] = useState<number>(0);

  // Smooth scroll tracking across section height
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Calculate exact scroll distance to reveal the last card in RTL layout
  useEffect(() => {
    const updateDistance = () => {
      if (trackRef.current && containerRef.current) {
        const trackEl = trackRef.current;
        const containerEl = containerRef.current;
        const maxScroll = Math.max(0, trackEl.scrollWidth - containerEl.clientWidth);
        setScrollDistance(maxScroll);
      }
    };

    updateDistance();
    const timer = setTimeout(updateDistance, 150);
    window.addEventListener("resize", updateDistance);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && trackRef.current && containerRef.current) {
      observer = new ResizeObserver(updateDistance);
      observer.observe(trackRef.current);
      observer.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateDistance);
      observer?.disconnect();
    };
  }, []);

  // Lock body scroll and handle Escape key when modal is open
  useEffect(() => {
    if (!selectedCard) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCard(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCard]);

  const x = useTransform(scrollYProgress, [0, 1], [0, scrollDistance]);

  return (
    <section
      ref={targetRef}
      id="lore"
      className="relative h-[220vh] bg-background border-t border-white/5"
    >
      {/* Sticky Full-Viewport Container */}
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden py-3 sm:py-6 md:py-8">
        
        {/* Background Ambient Glows */}
        <div className="pointer-events-none absolute left-1/4 top-1/4 -z-10 h-[650px] w-[650px] rounded-full bg-accent/10 blur-[150px]" />
        <div className="pointer-events-none absolute right-1/4 bottom-1/4 -z-10 h-[550px] w-[550px] rounded-full bg-amber-500/10 blur-[130px]" />

        {/* Top Header - RIGHT SIDE ALIGNED, RESPONSIVE YELLOW TEXT */}
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-10">
          <div className="flex flex-col items-start text-start">
            <EyebrowBadge>پایگاه داده استارک // آرشیو و دانشنامه</EyebrowBadge>
            <h2 className="mt-1 font-sans text-2xl font-bold leading-[0.95] tracking-tighter text-accent sm:text-5xl md:text-6xl lg:text-7xl">
              <GlowingText glowColor="rgba(212, 162, 47, 0.6)">
                <TextReveal
                  text="نمایشگاه فناوری و نوآوری آیرون‌من"
                  as="span"
                  delay={0.1}
                />
              </GlowingText>
            </h2>
          </div>
        </div>

        {/* Middle: CARDS Track with Dynamic Height Fitting for Mobile Viewports */}
        <div
          ref={containerRef}
          className="my-auto w-full overflow-hidden pt-2 pb-4 sm:pt-4 sm:pb-8 md:pt-6 md:pb-10"
        >
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-4 px-4 pe-12 sm:gap-6 sm:px-6 sm:pe-16 md:gap-8 md:px-10 md:pe-24 items-stretch py-2 sm:py-4"
          >
            {CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  onClick={() => setSelectedCard(card)}
                  className="group relative flex h-auto min-h-[340px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[480px] w-[280px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 pb-6 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-2 hover:border-accent/60 hover:shadow-[0_25px_60px_rgba(212,162,47,0.2)] sm:w-[380px] sm:p-7 sm:pb-8 md:w-[440px] md:p-8 md:pb-9 lg:w-[480px]"
                >
                  {/* Background Radial Gradient */}
                  <div
                    className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b ${card.gradient} opacity-20 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  {/* High-Tech HUD Corners */}
                  <div className="pointer-events-none absolute right-4 top-4 text-white/20 transition-colors group-hover:text-accent sm:right-6 sm:top-6">
                    <HudFrame corner="tr" size={20} />
                  </div>
                  <div className="pointer-events-none absolute bottom-4 left-4 text-white/20 transition-colors group-hover:text-accent sm:bottom-6 sm:left-6">
                    <HudFrame corner="bl" size={20} />
                  </div>

                  {/* Card Header Content */}
                  <div className="relative z-10 flex flex-col gap-3 sm:gap-4 md:gap-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent sm:text-xs">
                        {card.code}
                      </span>
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 md:h-16 md:w-16"
                        style={{ color: card.accentColor }}
                      >
                        <Icon size={26} className="sm:text-[30px] md:text-[34px]" weight="duotone" />
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 sm:text-xs">
                        {card.category}
                      </span>
                      <h3 className="mt-0.5 font-sans text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl md:text-4xl">
                        {card.title}
                      </h3>
                      <p className="font-mono text-[11px] text-zinc-400 sm:text-xs">
                        {card.subtitle}
                      </p>
                    </div>

                    <p className="line-clamp-2 font-sans text-xs leading-relaxed text-zinc-300 sm:line-clamp-3 md:line-clamp-4 md:text-sm">
                      {card.description}
                    </p>
                  </div>

                  {/* Card Bottom Specs & Expand Action */}
                  <div className="relative z-10 border-t border-white/10 pt-3 sm:pt-4 md:pt-6">
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {card.stats.map((s) => (
                        <div key={s.label} className="flex flex-col gap-0.5">
                          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-500 sm:text-[9px]">
                            {s.label}
                          </span>
                          <span className="font-mono text-xs font-bold text-foreground sm:text-sm md:text-base">
                            {s.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-accent sm:mt-5 sm:text-xs">
                      <span className="flex items-center gap-1.5 sm:gap-2">
                        مشاهده نقشه فنی
                        <CornersOut size={14} weight="bold" />
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Scroll Progress Bar */}
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-10">
          <div className="mb-1.5 h-px bg-white/10">
            <motion.div
              className="h-full origin-right bg-accent"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500 sm:text-[10px]">
            <span>آرشیو // ۰۰۱ - ۰۰۹</span>
            <span>اسکرول افقی</span>
            <span>اسکرول &darr;</span>
          </div>
        </div>

      </div>

      {/* Expanded Blueprint Card Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-lg"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-card-title"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85dvh] sm:max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-zinc-950 p-5 sm:p-6 md:p-10"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setSelectedCard(null)}
                aria-label="بستن پنجره"
                className="absolute end-4 top-4 sm:end-6 sm:top-6 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-foreground"
              >
                <X size={20} weight="bold" />
              </button>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pe-12">
                <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.3em] text-accent">
                  {selectedCard.code}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-zinc-400">
                  {selectedCard.category}
                </span>
              </div>

              <h3
                id="modal-card-title"
                className="mt-3 pe-10 font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-5xl"
              >
                {selectedCard.title}
              </h3>
              <p className="mt-1 font-mono text-xs sm:text-sm text-zinc-400">
                {selectedCard.subtitle}
              </p>

              <p className="mt-4 font-sans text-sm leading-relaxed text-zinc-300 sm:text-base md:text-lg">
                {selectedCard.description}
              </p>

              {/* Stats Grid */}
              <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                {selectedCard.stats.map((st) => (
                  <div key={st.label} className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      {st.label}
                    </span>
                    <span
                      className="font-mono text-base sm:text-lg font-bold md:text-xl"
                      style={{ color: selectedCard.accentColor }}
                    >
                      {st.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Technical Details */}
              <div className="mt-6 sm:mt-8">
                <h4 className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-400">
                  شرح فنی
                </h4>
                <ul className="mt-3 sm:mt-4 flex flex-col gap-2.5 sm:gap-3">
                  {selectedCard.details.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-sm text-zinc-300 md:text-base"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 sm:mt-10 flex justify-end">
                <button
                  onClick={() => setSelectedCard(null)}
                  className="w-full sm:w-auto rounded-full border border-accent/40 bg-accent/10 px-8 py-3 font-mono text-xs uppercase tracking-[0.22em] text-accent transition-colors hover:bg-accent hover:text-black"
                >
                  بستن عیب‌یابی
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
