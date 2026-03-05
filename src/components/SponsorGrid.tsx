import { sponsors } from "@/data/siteData";

const levels = [
  { key: "platinum", label: "白金級", style: "from-slate-700 to-slate-500" },
  { key: "gold", label: "黃金級", style: "from-amber-500 to-amber-400" },
  { key: "silver", label: "白銀級", style: "from-slate-400 to-slate-300" },
  { key: "community", label: "社群夥伴", style: "from-teal-600 to-cyan-500" },
] as const;

export default function SponsorGrid() {
  return (
    <section className="space-y-6">
      {levels.map((level) => {
        const names = sponsors[level.key];

        return (
          <div
            key={level.key}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="font-heading text-xl font-semibold text-slate-900">
              {level.label}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {names.map((name) => (
                <div
                  key={name}
                  className={`rounded-2xl bg-gradient-to-r ${level.style} p-[1px] transition hover:scale-[1.01]`}
                >
                  <div className="flex h-20 items-center justify-center rounded-2xl bg-white px-4 text-center text-sm font-semibold text-slate-700">
                    {name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
