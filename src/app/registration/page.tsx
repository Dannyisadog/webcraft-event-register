import type { Metadata } from "next";
import RegistrationForm from "@/components/RegistrationForm";

export const metadata: Metadata = {
  title: "立即報名 | FutureTech Conference 2026",
  description:
    "填寫 FutureTech Conference 2026 線上報名表，完成註冊與票種選擇。",
};

export default function RegistrationPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 lg:px-8">
      <section className="animate-rise-up">
        <h1 className="font-heading text-4xl font-bold text-slate-900">
          活動報名
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          現在完成報名，鎖定 FutureTech Conference 2026
          現場席次。名額有限，額滿為止。
        </p>
      </section>

      <div className="mt-10">
        <RegistrationForm />
      </div>
    </div>
  );
}
