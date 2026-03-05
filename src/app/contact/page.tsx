import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "聯絡資訊 | FutureTech Conference 2026",
  description: "查看 FutureTech Conference 2026 聯絡方式、常見問題與社群資訊。",
};

const social = [
  { label: "領英", href: "https://www.linkedin.com", icon: faLinkedin },
  { label: "臉書", href: "https://www.facebook.com", icon: faFacebook },
  { label: "Instagram", href: "https://www.instagram.com", icon: faInstagram },
  { label: "X", href: "https://www.x.com", icon: faXTwitter },
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 lg:px-8">
      <section className="animate-rise-up">
        <h1 className="font-heading text-4xl font-bold text-slate-900">
          聯絡我們
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          有任何票務、合作或活動安排問題，歡迎透過以下方式與我們聯繫。
        </p>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-2xl font-semibold text-slate-900">
            聯絡資訊
          </h2>
          <p className="mt-4 flex items-center text-sm text-slate-600">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="mr-2 text-sm text-teal-700"
            />
            hello@futuretechconf.tw
          </p>
          <p className="mt-2 flex items-center text-sm text-slate-600">
            <FontAwesomeIcon
              icon={faPhone}
              className="mr-2 text-sm text-teal-700"
            />
            +886 2 2345 6789
          </p>
          <p className="mt-2 flex items-center text-sm text-slate-600">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="mr-2 text-sm text-teal-700"
            />
            台灣台北市南港展覽館
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {social.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 transition hover:border-teal-600 hover:text-teal-700"
              >
                <FontAwesomeIcon icon={item.icon} className="mr-2 text-sm" />
                {item.label}
              </Link>
            ))}
          </div>
        </article>

        <article>
          <h2 className="font-heading text-2xl font-semibold text-slate-900">
            常見問題
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            快速查看活動參與、票務與現場服務相關說明。
          </p>
          <div className="mt-4">
            <FAQSection />
          </div>
        </article>
      </section>
    </div>
  );
}
