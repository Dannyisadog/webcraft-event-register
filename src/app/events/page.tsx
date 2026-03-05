import type { Metadata } from "next";
import SessionCard from "@/components/SessionCard";
import { sessions } from "@/data/siteData";

export const metadata: Metadata = {
  title: "議程總覽 | FutureTech Conference 2026",
  description:
    "瀏覽 FutureTech Conference 2026 完整場次，掌握講題、講者與舞台資訊。",
};

export default function EventsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 lg:px-8">
      <section className="animate-rise-up">
        <h1 className="font-heading text-4xl font-bold text-slate-900">
          會議議程
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          聚焦產品、工程、設計與創業實戰，精選兩天共 8
          場核心議程，協助你把新技術轉化為可執行方案。
        </p>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        {sessions.map((session) => (
          <SessionCard key={session.id} session={session} />
        ))}
      </section>
    </div>
  );
}
