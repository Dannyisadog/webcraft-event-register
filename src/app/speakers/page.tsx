import type { Metadata } from "next";
import SpeakerCard from "@/components/SpeakerCard";
import { speakers } from "@/data/siteData";

export const metadata: Metadata = {
  title: "講者陣容 | FutureTech Conference 2026",
  description: "認識 FutureTech Conference 2026 講者群，了解其背景與分享主題。",
};

export default function SpeakersPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 lg:px-8">
      <section className="animate-rise-up">
        <h1 className="font-heading text-4xl font-bold text-slate-900">
          講者陣容
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          來自產品、設計、資料與平台工程的一線領導者，分享最新策略與第一線實務經驗。
        </p>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {speakers.map((speaker) => (
          <SpeakerCard key={speaker.slug} speaker={speaker} />
        ))}
      </section>
    </div>
  );
}
