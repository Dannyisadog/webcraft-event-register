"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faCalendarDays,
  faCircleUser,
  faEnvelope,
  faHandshake,
  faMicrophoneLines,
  faTicket,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const navItems = [
  { href: "/", label: "首頁", icon: faCalendarDays },
  { href: "/events", label: "議程", icon: faMicrophoneLines },
  { href: "/speakers", label: "講者", icon: faCircleUser },
  { href: "/schedule", label: "時程", icon: faCalendarDays },
  { href: "/sponsors", label: "贊助夥伴", icon: faHandshake },
  { href: "/contact", label: "聯絡資訊", icon: faEnvelope },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-teal-100/80 bg-white/70 shadow-sm shadow-emerald-900/5 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="group flex items-center text-slate-900">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-white transition-transform duration-300 group-hover:rotate-6">
            <FontAwesomeIcon icon={faCalendarDays} className="text-base" />
          </span>
          <span className="ml-3 font-heading text-sm font-semibold leading-tight sm:text-base">
            FutureTech Conference 2026
          </span>
        </Link>

        <button
          type="button"
          className="rounded-lg border border-slate-300 px-3 py-2 text-slate-700 transition hover:border-teal-600 hover:text-teal-700 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="切換導覽選單"
          aria-expanded={open}
        >
          <FontAwesomeIcon icon={open ? faXmark : faBars} />
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-700 to-teal-600 text-white"
                      : "text-slate-700 hover:bg-teal-50 hover:text-teal-700"
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon} className="mr-2 text-sm" />
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/registration"
              className="ml-2 inline-flex items-center rounded-lg bg-gradient-to-r from-teal-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-95"
            >
              <FontAwesomeIcon icon={faTicket} className="mr-2 text-sm" />
              立即報名
            </Link>
          </li>
        </ul>
      </nav>

      {open ? (
        <div className="border-t border-teal-100 bg-white/90 px-4 py-4 backdrop-blur-xl lg:hidden">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`inline-flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-700 to-teal-600 text-white"
                        : "text-slate-700 hover:bg-teal-50 hover:text-teal-700"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="mr-2 text-sm"
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/registration"
                className="inline-flex w-full items-center rounded-lg bg-gradient-to-r from-teal-600 to-cyan-500 px-3 py-2 text-sm font-semibold text-white transition hover:brightness-95"
                onClick={() => setOpen(false)}
              >
                <FontAwesomeIcon icon={faTicket} className="mr-2 text-sm" />
                立即報名
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
