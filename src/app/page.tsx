import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faCalendar,
  faCircleCheck,
  faLocationDot,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import Hero from "@/components/Hero";
import SessionCard from "@/components/SessionCard";
import SpeakerCard from "@/components/SpeakerCard";
import SponsorGrid from "@/components/SponsorGrid";
import { eventInfo, highlights, sessions, speakers } from "@/data/siteData";

export const metadata: Metadata = {
  title: "首頁 | FutureTech Conference 2026",
  description:
    "FutureTech Conference 2026 是台北年度科技大會，提供議程、講者、時程與線上報名。",
};

export default function Home() {
  return (
    <div className="pb-6">
      <Hero />

      <section
        id="about"
        className="mx-auto mt-20 w-full max-w-7xl px-4 lg:px-8"
      >
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="font-heading text-3xl font-semibold text-slate-900">
            活動介紹
          </h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-slate-600">
            {eventInfo.description}
          </p>
          <div className="mt-5 grid gap-3 text-sm text-slate-700 md:grid-cols-3">
            <p className="inline-flex items-center rounded-lg bg-slate-50 px-3 py-2">
              <FontAwesomeIcon
                icon={faCalendar}
                className="mr-2 text-sm text-teal-700"
              />
              {eventInfo.dates}
            </p>
            <p className="inline-flex items-center rounded-lg bg-slate-50 px-3 py-2">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="mr-2 text-sm text-teal-700"
              />
              {eventInfo.location}
            </p>
            <p className="inline-flex items-center rounded-lg bg-slate-50 px-3 py-2">
              <FontAwesomeIcon
                icon={faUsers}
                className="mr-2 text-sm text-teal-700"
              />
              {eventInfo.audience}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 w-full max-w-7xl px-4 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="font-heading text-3xl font-semibold text-slate-900">
            活動亮點
          </h2>
          <span className="text-sm text-slate-500">精選你不可錯過的體驗</span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-300"
            >
              <h3 className="font-heading text-xl font-semibold text-slate-900">
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="mr-2 text-sm text-teal-700"
                />
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 w-full max-w-7xl px-4 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="font-heading text-3xl font-semibold text-slate-900">
            精選講者
          </h2>
          <Link
            href="/speakers"
            className="text-sm font-semibold text-emerald-700 transition hover:text-teal-700"
          >
            查看全部講者
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {speakers.slice(0, 3).map((speaker) => (
            <SpeakerCard key={speaker.slug} speaker={speaker} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 w-full max-w-7xl px-4 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="font-heading text-3xl font-semibold text-slate-900">
            時程預覽
          </h2>
          <Link
            href="/schedule"
            className="text-sm font-semibold text-emerald-700 transition hover:text-teal-700"
          >
            查看完整時程
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sessions.slice(0, 3).map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 w-full max-w-7xl px-4 lg:px-8">
        <div className="rounded-3xl border border-teal-200 bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-500 p-8 text-white">
          <h2 className="font-heading text-3xl font-semibold">
            準備好加入 FutureTech 了嗎？
          </h2>
          <p className="mt-3 max-w-2xl text-white/90">
            與來自不同領域的創新者面對面交流，把最新技術洞察帶回你的產品與團隊。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/registration"
              className="inline-flex items-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:-translate-y-0.5"
            >
              <FontAwesomeIcon icon={faBullseye} className="mr-2 text-sm" />
              立即報名
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center rounded-xl border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              探索全部議程
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 w-full max-w-7xl px-4 lg:px-8">
        <h2 className="mb-6 font-heading text-3xl font-semibold text-slate-900">
          贊助夥伴
        </h2>
        <SponsorGrid />
      </section>
    </div>
  );
}
