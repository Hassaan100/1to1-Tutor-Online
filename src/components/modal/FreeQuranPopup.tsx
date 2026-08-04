"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function FreeQuranPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const popupKey = "groomers-quran-popup-seen-v2";
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(popupKey) === "true";
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(popupKey, "true");
      } catch {
        // Storage can be unavailable in private browsing; keep showing the popup.
      }
      setOpen(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quran-popup-title"
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-3xl"
      >
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-100" />
        <div className="absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-sky-100" />
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Quran teaching offer"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-xl text-slate-500 shadow-sm transition hover:bg-slate-100 hover:text-slate-900"
        >
          ×
        </button>
        <div className="relative grid items-stretch md:grid-cols-2">
          <div className="relative order-2 h-40 min-h-0 overflow-hidden bg-blue-50 sm:h-52 md:order-1 md:h-auto md:min-h-[520px]">
            <Image
              src="/assets/img/quran-learning-new.png"
              alt="Quran learning"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[77%_30%]"
            />
          </div>
          <div className="relative order-1 flex min-h-0 flex-col justify-center px-5 py-8 text-center sm:px-8 sm:py-10 md:order-2">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
              A special opportunity
            </p>
            <h2
              id="quran-popup-title"
              className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl"
            >
              Give your child the gift of Quran learning
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
              Start free one-to-one online Quran lessons with caring, qualified
              teachers—at a time that works for your family.
            </p>
            <div className="mx-auto mt-4 grid max-w-sm grid-cols-3 gap-2 text-xs font-semibold text-slate-700">
              <span className="rounded-xl bg-blue-50 px-2 py-2">
                Qualified teachers
              </span>
              <span className="rounded-xl bg-sky-50 px-2 py-2">
                Flexible timing
              </span>
              <span className="rounded-xl bg-indigo-50 px-2 py-2">
                1-to-1 lessons
              </span>
            </div>
            <Link
              href="/sign-up"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Reserve your free lesson <span className="ml-2">↗</span>
            </Link>
            <p className="mt-2 text-xs text-slate-400">
              No commitment · Limited places available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
