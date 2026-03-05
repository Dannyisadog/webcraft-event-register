import type { Metadata } from "next";
import ScheduleTable from "@/components/ScheduleTable";
import { sessions } from "@/data/siteData";

export const metadata: Metadata = {
  title: "完整時程 | FutureTech Conference 2026",
  description:
    "依據日期篩選 FutureTech Conference 2026 時程，快速找到你要參與的場次。",
};

export default function SchedulePage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 lg:px-8">
      <section className="animate-rise-up">
        <h1 className="font-heading text-4xl font-bold text-slate-900">
          活動時程
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          依天篩選、快速掃描重點內容，安排你的最佳參與路線。
        </p>
      </section>

      <div className="mt-10">
        <ScheduleTable sessions={sessions} />
      </div>
    </div>
  );
}
