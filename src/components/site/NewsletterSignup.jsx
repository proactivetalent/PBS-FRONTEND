"use client";

import { useState } from "react";
import { apiRequest } from "@/utils/csrfHandler";

/** Newsletter box. Only says "subscribed" when the portal confirms it. */
export default function NewsletterSignup() {
  const [status, setStatus] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await apiRequest("post", "/subscribe", {
        "widget-subscribe-form-email": new FormData(form).get("email"),
      });
      if (res.data?.alert !== "success") throw new Error("not subscribed");
      form.reset();
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="rounded-2xl border border-[#E2E7E5] bg-white p-6">
      <h2 className="text-lg font-semibold">Get our updates</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[#4B5551]">Compliance news and deadlines for NYC buildings.</p>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
        <label className="text-sm font-semibold">
          Email
          <input name="email" type="email" required autoComplete="email" className="mt-1.5 w-full rounded-xl border border-[#8B9691] bg-white px-4 py-3 text-base font-normal focus:border-[#3F6F38] focus:outline focus:outline-2 focus:outline-[#8AD5B7]" />
        </label>
        <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-xl bg-[#8AD5B7] px-5 py-3 font-semibold text-[#1E2322] transition-colors hover:bg-[#76c8a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F6F38] disabled:opacity-60">
          {status === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
        <p role="status" className="text-sm">
          {status === "done" && <span className="font-semibold text-[#2F5A29]">You&apos;re subscribed. Thank you.</span>}
          {status === "failed" && <span className="font-medium text-[#B42318]">That didn&apos;t go through. Email info@pbs.nyc and we&apos;ll add you.</span>}
        </p>
      </form>
    </div>
  );
}
