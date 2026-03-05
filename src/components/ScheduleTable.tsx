"use client";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faClock,
  faLocationDot,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import type { Session } from "@/data/siteData";

type ScheduleTableProps = {
  sessions: Session[];
};

const days: Array<Session["day"]> = ["第一天", "第二天"];

export default function ScheduleTable({ sessions }: ScheduleTableProps) {
  const [activeDay, setActiveDay] = useState<Session["day"]>("第一天");

  const filtered = useMemo(
    () => sessions.filter((session) => session.day === activeDay),
    [activeDay, sessions],
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-semibold text-slate-900">
          完整時程
        </h2>
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
          {days.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeDay === day
                  ? "bg-emerald-700 text-white"
                  : "text-slate-600 hover:text-teal-700"
              }`}
            >
              <FontAwesomeIcon icon={faCalendar} className="mr-2 text-sm" />
              {day}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((session) => (
          <article
            key={session.id}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-teal-300 hover:bg-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-lg font-semibold text-slate-900">
                {session.title}
              </h3>
              <span className="inline-flex items-center rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                <FontAwesomeIcon icon={faClock} className="mr-2 text-xs" />
                {session.time}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600">
              <p className="inline-flex items-center">
                <FontAwesomeIcon
                  icon={faUser}
                  className="mr-2 text-sm text-teal-700"
                />
                {session.speaker}
              </p>
              <p className="inline-flex items-center">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mr-2 text-sm text-teal-700"
                />
                {session.stage} / {session.room}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {session.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
