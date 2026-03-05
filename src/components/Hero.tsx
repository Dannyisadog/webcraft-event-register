import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faLocationDot,
  faTicket,
} from "@fortawesome/free-solid-svg-icons";
import { eventInfo } from "@/data/siteData";
import AnimatedStats from "./AnimatedStats";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pt-12 lg:px-8 lg:pt-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="animate-rise-up">
          <span className="inline-flex items-center rounded-full border border-teal-300 bg-teal-50 px-4 py-1 text-xs font-semibold tracking-wide text-teal-800">
            <FontAwesomeIcon icon={faCalendar} className="mr-2 text-xs" />
            2026 年度科技大會
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            FutureTech Conference 2026
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            探索科技未來，與產業領袖和創新者共同打造下一個世代的產品與體驗。
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-700">
            <p className="inline-flex items-center rounded-lg bg-white px-3 py-2 shadow-sm">
              <FontAwesomeIcon
                icon={faCalendar}
                className="mr-2 text-sm text-teal-700"
              />
              {eventInfo.dates}
            </p>
            <p className="inline-flex items-center rounded-lg bg-white px-3 py-2 shadow-sm">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="mr-2 text-sm text-teal-700"
              />
              台北，台灣
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/registration"
              className="inline-flex items-center rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              <FontAwesomeIcon icon={faTicket} className="mr-2 text-sm" />
              立即報名
            </Link>
            <Link
              href="/schedule"
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-600 hover:text-teal-700"
            >
              <FontAwesomeIcon icon={faCalendar} className="mr-2 text-sm" />
              查看時程
            </Link>
          </div>
        </div>

        <div className="animate-rise-up-delayed rounded-3xl border border-white/70 bg-gradient-to-br from-emerald-700 via-teal-600 to-cyan-500 p-6 text-white shadow-2xl shadow-teal-300/35">
          <h2 className="font-heading text-xl font-semibold">
            為什麼參加 FutureTech？
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/90">
            <li>第一手掌握 AI 與雲端平台實戰趨勢</li>
            <li>與跨領域專家建立高價值連結</li>
            <li>帶回可落地的產品與工程方法</li>
          </ul>
          <div className="mt-8 rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-wide text-white/80">
              活動亮點數據
            </p>
            <AnimatedStats />
          </div>
        </div>
      </div>
    </section>
  );
}
