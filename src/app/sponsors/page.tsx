import type { Metadata } from "next";
import SponsorGrid from "@/components/SponsorGrid";

export const metadata: Metadata = {
  title: "贊助夥伴 | FutureTech Conference 2026",
  description:
    "感謝支持 FutureTech Conference 2026 的白金、黃金、白銀與社群夥伴。",
};

export default function SponsorsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 lg:px-8">
      <section className="animate-rise-up">
        <h1 className="font-heading text-4xl font-bold text-slate-900">
          贊助夥伴
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          感謝夥伴支持 FutureTech Conference 2026，攜手打造高品質技術交流平台。
        </p>
      </section>

      <div className="mt-10">
        <SponsorGrid />
      </div>
    </div>
  );
}
