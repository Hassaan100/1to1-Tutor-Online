"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

export default function FreeQuranPopup() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState("+44");
  const [countryOpen, setCountryOpen] = useState(false);
  const countryFlags: Record<string, string> = {
    "+44": "https://flagcdn.com/w80/gb.png",
    "+1": "https://flagcdn.com/w80/us.png",
    "+971": "https://flagcdn.com/w80/ae.png",
    "+64": "https://flagcdn.com/w80/nz.png",
    "+61": "https://flagcdn.com/w80/au.png",
    "+974": "https://flagcdn.com/w80/qa.png",
  };

  useEffect(() => {
    const submittedKey = "groomers-quran-contact-submitted";
    let hasSubmitted = false;
    try {
      hasSubmitted = window.localStorage.getItem(submittedKey) === "true";
    } catch {
      hasSubmitted = false;
    }
    if (hasSubmitted) return;

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const countryCode = formData.get("countryCode");
    const number = formData.get("number");

    try {
      const response = await fetch("/api/quran-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          countryCode,
          number,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        toast.error(
          result.message || "Something went wrong. Please try again.",
        );

        setLoading(false);
        return;
      }

      window.localStorage.setItem("groomers-quran-contact-submitted", "true");

      toast.success("Thank you! Your request has been submitted successfully.");

      setSubmitted(true);
      setLoading(false);

      window.setTimeout(() => {
        setOpen(false);
      }, 1800);
    } catch (error) {
      console.error("Submit Error:", error);

      toast.error("Something went wrong. Please try again.");

      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quran-popup-title"
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-3xl"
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
          <div className="relative order-2 hidden min-h-0 overflow-hidden bg-blue-50 md:order-1 md:block md:h-auto md:min-h-[520px]">
            <Image
              src="/assets/img/quran-learning-new.png"
              alt="Quran learning"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[77%_30%]"
            />
          </div>
          <div className="relative order-1 flex min-h-0 flex-col justify-center px-4 py-5 text-center sm:px-8 sm:py-8 md:order-2">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
              A special opportunity
            </p>
            <h2
              id="quran-popup-title"
              className="text-[30px]! font-bold leading-tight tracking-tight text-slate-900 sm:text-2xl!"
            >
              Give your child the gift of Quran learning
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-5 text-slate-600">
              Start free one-to-one online Quran lessons with caring, qualified
              teachers—at a time that works for your family.
            </p>
            <div className="mx-auto mt-2 grid w-full max-w-sm grid-cols-3 gap-1.5 text-[11px] font-semibold text-slate-700 sm:text-xs">
              <span className="whitespace-nowrap rounded-xl bg-blue-50 px-1.5 py-2">
                Qualified
              </span>
              <span className="whitespace-nowrap rounded-xl bg-sky-50 px-1.5 py-2">
                Flexible
              </span>
              <span className="whitespace-nowrap rounded-xl bg-indigo-50 px-1.5 py-2">
                1-to-1
              </span>
            </div>
            {submitted ? (
              <p className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                Thank you! We will contact you shortly.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-3 w-full max-w-sm space-y-1 [&>button:first-of-type]:hidden"
              >
                <div className="flex gap-2">
                  <span className="relative flex w-[72px] shrink-0 items-center rounded-xl border border-slate-200 bg-white sm:w-[80px]">
                    <button
                      type="button"
                      aria-label="Choose country"
                      aria-expanded={countryOpen}
                      onClick={() => setCountryOpen((value) => !value)}
                      className="flex w-full items-center justify-center px-1.5 py-2.5"
                    >
                      <img
                        src={countryFlags[countryCode]}
                        alt="Selected country flag"
                        className="h-auto w-5 rounded-sm"
                      />
                      <span className="ml-1 text-xs text-slate-700">
                        {countryCode}
                      </span>
                      <span className="ml-1 text-xs text-slate-400">⌄</span>
                    </button>
                    {countryOpen && (
                      <div className="absolute bottom-full left-0 z-20 mb-1 flex w-[118px] flex-col rounded-xl border border-slate-200 bg-white p-1 shadow-xl">
                        {Object.entries(countryFlags).map(([code, flag]) => (
                          <button
                            key={code}
                            type="button"
                            aria-label={`Select country code ${code}`}
                            onClick={() => {
                              setCountryCode(code);
                              setCountryOpen(false);
                            }}
                            className="flex items-center gap-2 rounded-lg px-2 py-2 text-left text-xs text-slate-700 hover:bg-blue-50"
                          >
                            <img
                              src={flag}
                              alt="Country flag"
                              className="h-auto w-5 rounded-sm"
                            />
                            <span>{code}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    <select
                      name="countryCode"
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(event) => setCountryCode(event.target.value)}
                      className="hidden"
                    >
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+971">🇦🇪 +971</option>
                      <option value="+64">🇳🇿 +64</option>
                      <option value="+61">🇦🇺 +61</option>
                      <option value="+974">🇶🇦 +974</option>
                    </select>
                  </span>
                  <input
                    required
                    name="number"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    onInput={(event) => {
                      event.currentTarget.value =
                        event.currentTarget.value.replace(/\D/g, "");
                    }}
                    placeholder="Phone number"
                    aria-label="Phone number"
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-[10px] text-slate-800 outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="theme-btn theme-btn-big mt-2 inline-flex w-full items-center justify-center disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Sending...
                    </>
                  ) : (
                    "Reserve your free lesson"
                  )}
                </button>
              </form>
            )}
            {/* The form above is the only popup action. */}
            {/* <Link
              href="/sign-up"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Reserve your free lesson <span className="ml-2">↗</span>
            </Link> */}
            <p className="mt-1 text-xs text-slate-400">
              No commitment · Limited places available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
