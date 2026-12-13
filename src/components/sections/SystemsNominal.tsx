"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlowingText } from "@/components/ui/AnimatedText";

const telemetry = [
  { label: "یکپارچگی زره", value: "۹۹.۲٪", note: "شبکه نانوذرات" },
  { label: "خروجی قوس", value: "۳.۴ گیگاژول/ث", note: "هم‌جوشی سرد با هسته ویبرانیوم" },
  { label: "سقف پرواز", value: "۷۲.۸ کیلومتر", note: "کمک استراتوسفری" },
  { label: "زمان پاسخ", value: "۰.۰۱۸ ثانیه", note: "لینک عصبی، جارویس" },
];

export function SystemsNominal() {
  return (
    <section
      id="systems"
      className="relative border-t border-white/5 bg-background px-6 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-16 md:grid md:grid-cols-[5fr_4fr] md:gap-20">
        <AnimatedSection className="flex flex-col gap-8">
          <AnimatedItem>
            <EyebrowBadge>جارویس // سیستم‌ها پایدار</EyebrowBadge>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="max-w-[16ch] font-sans text-4xl font-semibold leading-[0.98] tracking-tighter text-foreground md:text-6xl">
              «و من&hellip;{" "}
              <GlowingText className="text-accent">آیرون‌من هستم.</GlowingText>»
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="max-w-[48ch] font-sans text-base leading-relaxed text-zinc-400 md:text-lg">
              تلنگری که در سراسر جهان شنیده شد. مارک ۸۵ در شش ساعت مهندسی شد و
              در ثانیه‌ها بازنشسته شد &mdash; آخرین لحظه‌اش دلیلی است که هنوز
              هیچ‌کدام از ما اینجا هستیم. هر خواندنی که در زیر می‌بینید چیزی است
              که جارویس در آخرین فریم پیش از انفجار ثبت کرد.
            </p>
          </AnimatedItem>
          <AnimatedItem>
            <a
              href="#footer"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-all duration-200 hover:bg-white/[0.08] active:translate-y-[1px]"
            >
              باز کردن آرشیو زره
              <ArrowUpRight
                size={14}
                weight="bold"
                className="-scale-x-100 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="flex flex-col divide-y divide-white/8 border-t border-white/8 font-mono md:mt-3">
          {telemetry.map((row) => (
            <AnimatedItem key={row.label}>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                    {row.label}
                  </span>
                  <span className="font-sans text-[13px] text-zinc-400">
                    {row.note}
                  </span>
                </div>
                <span className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                  {row.value}
                </span>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
