import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons";

const socialLinks = [
  { href: "https://www.linkedin.com", label: "領英", icon: faLinkedin },
  { href: "https://www.facebook.com", label: "臉書", icon: faFacebook },
  { href: "https://www.instagram.com", label: "Instagram", icon: faInstagram },
  { href: "https://www.x.com", label: "X", icon: faXTwitter },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-teal-100 bg-gradient-to-b from-white/90 to-emerald-50/40 backdrop-blur-sm">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 lg:px-8">
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-900">
            FutureTech Conference 2026
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            連結技術、設計與商業，打造下一代數位產品。歡迎你在台北與全球創新者交流。
          </p>
        </div>

        <div>
          <h4 className="font-heading text-base font-semibold text-slate-900">
            活動資訊
          </h4>
          <p className="mt-3 flex items-center text-sm text-slate-600">
            <FontAwesomeIcon icon={faLocationDot} className="mr-2 text-sm" />
            台灣台北市南港展覽館
          </p>
          <p className="mt-2 flex items-center text-sm text-slate-600">
            <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-sm" />
            hello@futuretechconf.tw
          </p>
        </div>

        <div>
          <h4 className="font-heading text-base font-semibold text-slate-900">
            社群連結
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {socialLinks.map((item) => (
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
        </div>
      </div>
      <div className="border-t border-teal-100 py-4 text-center text-xs text-slate-500">
        © 2026 FutureTech Conference. 保留所有權利。
      </div>
    </footer>
  );
}
