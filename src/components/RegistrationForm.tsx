"use client";

import { FormEvent, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faTicket } from "@fortawesome/free-solid-svg-icons";

type FormState = {
  fullName: string;
  email: string;
  company: string;
  jobTitle: string;
  ticketType: string;
  dietary: string;
  message: string;
};

const defaultState: FormState = {
  fullName: "",
  email: "",
  company: "",
  jobTitle: "",
  ticketType: "一般票",
  dietary: "無",
  message: "",
};

export default function RegistrationForm() {
  const [form, setForm] = useState<FormState>(defaultState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!form.fullName.trim()) nextErrors.fullName = "請輸入姓名";
    if (!form.email.trim()) {
      nextErrors.email = "請輸入電子郵件";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "電子郵件格式不正確";
    }
    if (!form.company.trim()) nextErrors.company = "請輸入公司名稱";
    if (!form.jobTitle.trim()) nextErrors.jobTitle = "請輸入職稱";

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setForm(defaultState);
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="font-heading text-2xl font-semibold text-slate-900">
        <FontAwesomeIcon
          icon={faTicket}
          className="mr-2 text-lg text-teal-700"
        />
        線上報名表單
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        請填寫以下資訊，我們將寄送報名確認與活動通知。
      </p>

      <form
        className="mt-6 grid gap-4 md:grid-cols-2"
        onSubmit={handleSubmit}
        noValidate
      >
        <div>
          <label
            htmlFor="fullName"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            姓名
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600"
          />
          {errors.fullName ? (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            電子郵件
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600"
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            公司
          </label>
          <input
            id="company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600"
          />
          {errors.company ? (
            <p className="mt-1 text-xs text-red-600">{errors.company}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="jobTitle"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            職稱
          </label>
          <input
            id="jobTitle"
            type="text"
            value={form.jobTitle}
            onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600"
          />
          {errors.jobTitle ? (
            <p className="mt-1 text-xs text-red-600">{errors.jobTitle}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="ticketType"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            票種
          </label>
          <select
            id="ticketType"
            value={form.ticketType}
            onChange={(e) => setForm({ ...form, ticketType: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600"
          >
            <option>一般票</option>
            <option>團體票</option>
            <option>學生票</option>
            <option>尊榮票</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="dietary"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            飲食需求
          </label>
          <input
            id="dietary"
            type="text"
            value={form.dietary}
            onChange={(e) => setForm({ ...form, dietary: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600"
            placeholder="例如：蛋奶素、無麩質"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="message"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            留言
          </label>
          <textarea
            id="message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={4}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600"
            placeholder="想告訴我們的需求或問題"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="inline-flex items-center rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <FontAwesomeIcon icon={faTicket} className="mr-2 text-sm" />
            送出報名
          </button>
          {submitted ? (
            <p className="mt-3 inline-flex items-center text-sm font-medium text-emerald-600">
              <FontAwesomeIcon icon={faCheckCircle} className="mr-2 text-sm" />
              報名成功！我們已收到你的資料。
            </p>
          ) : null}
        </div>
      </form>
    </section>
  );
}
