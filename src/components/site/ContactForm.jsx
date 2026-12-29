"use client";

import { useState } from "react";
import { apiRequest } from "@/utils/csrfHandler";

const field =
  "mt-1.5 w-full rounded-xl border border-[#8B9691] bg-white px-4 py-3 text-base font-normal text-[#1F2624] placeholder:text-[#6B7671] focus:border-[#3F6F38] focus:outline focus:outline-2 focus:outline-[#8AD5B7]";

/** Sends to the portal's /api/contact endpoint, the same one the old contact form used. */
export default function ContactForm({ button = "Send message" }) {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(new FormData(form));
    const phone = v.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
    const found = {};
    if (v.full_name.trim().length < 2) found.full_name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) found.email = "Enter a valid email address";
    if (phone.length !== 10) found.phone = "Enter a 10-digit phone number";
    if (v.message.trim().length < 10) found.message = "Tell us a little more (at least 10 characters)";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.elements[first].focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await apiRequest("post", "/contact", {
        full_name: v.full_name.trim(),
        email: v.email.trim(),
        phone,
        message: v.message.trim(),
      });
      if (res.data?.success === false) throw new Error("not sent");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const input = (name, label, props) => (
    <label className="block text-[15px] font-semibold">
      {label}
      <input name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} className={field} {...props} />
      {errors[name] && <span id={`${name}-error`} className="mt-1 block text-sm font-medium text-[#B42318]">{errors[name]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-2xl border border-[#E2E7E5] bg-white p-6 sm:grid-cols-2 sm:p-8">
      <div className="sm:col-span-2">{input("full_name", "Full name", { autoComplete: "name" })}</div>
      {input("email", "Email", { type: "email", autoComplete: "email" })}
      {input("phone", "Phone", { type: "tel", autoComplete: "tel" })}
      <label className="block text-[15px] font-semibold sm:col-span-2">
        How can we help?
        <textarea name="message" rows={5} maxLength={5000} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className={field} placeholder="Building address and what you need" />
        {errors.message && <span id="message-error" className="mt-1 block text-sm font-medium text-[#B42318]">{errors.message}</span>}
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#8AD5B7] px-8 py-3 text-base font-semibold text-[#1E2322] transition-colors hover:bg-[#76c8a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F6F38] disabled:opacity-60">
          {status === "sending" ? "Sending…" : button}
        </button>
        <p role="status" className="text-[15px]">
          {status === "sent" && <span className="font-semibold text-[#2F5A29]">Thanks, your message was sent. We&apos;ll get back to you soon.</span>}
          {status === "failed" && <span className="font-medium text-[#B42318]">Your message didn&apos;t go through. Please call 212-271-6837 or email info@pbs.nyc.</span>}
        </p>
      </div>
    </form>
  );
}
