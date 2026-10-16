"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

type FormValues = {
  name: string;
  email: string;
  number: string;
  timing: string;
  subject: string;
  grade: string;
};

interface FreeQuranCountryOption {
  name: string;
  code: string;
  flag: string;
}

const freeQuranCountryOptions: FreeQuranCountryOption[] = [
  {
    name: "United Kingdom",
    code: "+44",
    flag: "https://flagcdn.com/w80/gb.png",
  },
  {
    name: "United States",
    code: "+1",
    flag: "https://flagcdn.com/w80/us.png",
  },
  {
    name: "Canada",
    code: "+1",
    flag: "https://flagcdn.com/w80/ca.png",
  },
  {
    name: "Ireland",
    code: "+353",
    flag: "https://flagcdn.com/w80/ie.png",
  },
  {
    name: "United Arab Emirates",
    code: "+971",
    flag: "https://flagcdn.com/w80/ae.png",
  },
  {
    name: "Saudi Arabia",
    code: "+966",
    flag: "https://flagcdn.com/w80/sa.png",
  },
  {
    name: "Australia",
    code: "+61",
    flag: "https://flagcdn.com/w80/au.png",
  },
  {
    name: "Qatar",
    code: "+974",
    flag: "https://flagcdn.com/w80/qa.png",
  },
  {
    name: "New Zealand",
    code: "+64",
    flag: "https://flagcdn.com/w80/nz.png",
  },
];

const timings = ["Morning", "Evening", "Night"];

const subjects = ["Quran", "Qaida", "Tajweed", "Islamic Studies", "Arabic"];

const grades = [
  "Preschool",
  "Kindergarten",
  ...Array.from({ length: 12 }, (_, index) => `Grade ${index + 1}`),
];

const phonePatterns: Record<
  string,
  { maxLength: number; placeholder: string }
> = {
  "+44": { maxLength: 10, placeholder: "7911 123456" },
  "+1": { maxLength: 10, placeholder: "201 555 0123" },
  "+353": { maxLength: 10, placeholder: "85 123 4567" },
  "+971": { maxLength: 9, placeholder: "50 123 4567" },
  "+966": { maxLength: 9, placeholder: "50 123 4567" },
  "+64": { maxLength: 9, placeholder: "21 123 4567" },
  "+61": { maxLength: 9, placeholder: "412 345 678" },
  "+974": { maxLength: 8, placeholder: "3312 3456" },
};

const TOTAL_STEPS = 3;

/* =========================================
   ICONS
========================================= */

function UserIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.7" />

      <path
        d="M4.5 20C5.5 16.2 8.4 14.5 12 14.5C15.6 14.5 18.5 16.2 19.5 20"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />

      <path
        d="M4.5 7L12 12.5L19.5 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6.5 3.5H9.5L11 8L8.5 9.5C9.4 11.6 11.4 13.6 13.5 14.5L15 12L19.5 13.5V16.5C19.5 17.6 18.6 18.5 17.5 18.5C11 18 5.5 12.5 5 6C5 4.9 5.9 3.5 6.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />

      <path
        d="M12 7.5V12L15 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BookOpenIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 6.5C10.5 5 8 4.5 4 4.5V17.5C8 17.5 10.5 18 12 19.5C13.5 18 16 17.5 20 17.5V4.5C16 4.5 13.5 5 12 6.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <path
        d="M12 6.5V19.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GraduationCapIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 8L12 3.5L22 8L12 12.5L2 8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <path
        d="M6.5 10.2V15C6.5 16.5 9 18 12 18C15 18 17.5 16.5 17.5 15V10.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      <path
        d="M21 9V15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function FreeQuranPopup() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const [selectedPhoneCountry, setSelectedPhoneCountry] =
    useState<FreeQuranCountryOption>(freeQuranCountryOptions[0]!);
  const [countryCode, setCountryCode] = useState("+44");
  const [countryOpen, setCountryOpen] = useState(false);

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    number: "",
    timing: "",
    subject: "",
    grade: "",
  });

  /* =========================================
     OPEN POPUP
  ========================================= */

  useEffect(() => {
    const submittedKey = "groomers-quran-contact-submitted";

    let hasSubmitted = false;

    try {
      hasSubmitted = window.localStorage.getItem(submittedKey) === "true";
    } catch {
      hasSubmitted = false;
    }

    if (hasSubmitted) {
      setSubmitted(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleOpenRequest = () => setOpen(true);

    window.addEventListener("open-quran-popup", handleOpenRequest);

    return () => {
      window.removeEventListener("open-quran-popup", handleOpenRequest);
    };
  }, []);

  /* =========================================
     UPDATE FORM VALUE
  ========================================= */

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  /* =========================================
     VALIDATION
  ========================================= */

  const validateStep = (currentStep: number) => {
    if (currentStep === 1) {
      if (!values.name.trim()) {
        setError("Please enter your name.");
        return false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!values.email.trim() || !emailPattern.test(values.email)) {
        setError("Please enter a valid email address.");
        return false;
      }
    }

    if (currentStep === 2) {
      if (!values.number.trim()) {
        setError("Please enter your WhatsApp number.");
        return false;
      }

      if (!values.timing) {
        setError("Please select your preferred contact time.");
        return false;
      }
    }

    if (currentStep === 3) {
      if (!values.subject) {
        setError("Please select a subject.");
        return false;
      }

      if (!values.grade) {
        setError("Please select a grade.");
        return false;
      }
    }

    return true;
  };

  /* =========================================
     NEXT STEP
  ========================================= */

  const handleNext = () => {
    if (!validateStep(step)) return;

    setError("");

    setStep((current) => Math.min(current + 1, TOTAL_STEPS));
  };

  /* =========================================
     BACK STEP
  ========================================= */

  const handleBack = () => {
    setError("");

    setStep((current) => Math.max(current - 1, 1));
  };

  /* =========================================
     SUBMIT
  ========================================= */

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateStep(3)) return;

    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/quran-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          countryCode,
          number: values.number.trim(),
          timing: values.timing,
          subject: values.subject,
          grade: values.grade,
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
    } catch (submitError) {
      console.error("Submit Error:", submitError);

      toast.error("Something went wrong. Please try again.");

      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex min-h-dvh items-center justify-center overflow-y-auto bg-slate-950/60 p-2.5 backdrop-blur-sm sm:p-3 md:p-4">
      {/* =========================================
          POPUP
      ========================================= */}

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quran-popup-title"
        className="
          relative
          my-auto
          max-h-[calc(100dvh-20px)]
          w-full
          max-w-[900px]
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-2xl
          sm:max-h-[calc(100dvh-24px)]
          sm:rounded-3xl
          md:max-h-[calc(100dvh-32px)]
        "
      >
        {/* DECORATIVE CIRCLES */}

        <div className="pointer-events-none absolute -right-16 -top-16 z-0 h-40 w-40 rounded-full bg-blue-100" />

        <div className="pointer-events-none absolute -bottom-20 -left-16 z-0 h-44 w-44 rounded-full bg-sky-100" />

        {/* CLOSE BUTTON */}

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Quran teaching offer"
          className="
            absolute
            right-2.5
            top-2.5
            z-30
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            bg-white/90
            text-lg
            text-slate-500
            shadow-sm
            transition
            hover:bg-slate-100
            hover:text-slate-900
            sm:right-4
            sm:top-4
            sm:h-9
            sm:w-9
            sm:text-xl
          "
        >
          ×
        </button>

        {/* =========================================
            MAIN GRID
        ========================================= */}

        <div className="relative grid items-stretch md:grid-cols-[1.35fr_1fr]">
          {/* =========================================
              CONTENT SIDE
          ========================================= */}

          <div
            className="
              relative
              z-10
              order-1
              flex
              min-h-0
              flex-col
              justify-center
              px-3
              py-4
              text-center
              sm:px-7
              sm:py-6
              md:px-9
            "
          >
            {/* LABEL */}

            <p
              className="
                mx-auto
                mb-2
                w-fit
                rounded-full
                bg-blue-50
                px-3
                py-0.5
                text-[9px]!
                font-extrabold!
                uppercase
                tracking-[0.2em]
                text-blue-700
                sm:text-[10px]!
                sm:tracking-[0.25em]
              "
            >
              A special opportunity
            </p>

            {/* TITLE */}

            <h2
              id="quran-popup-title"
              className="
                text-[19px]
                font-bold
                leading-tight
                tracking-tight
                text-slate-900
                sm:text-[30px]!
              "
            >
              Quran Learning for Your Child
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                mx-auto
                mt-1.5
                max-w-lg
                text-[12px]
                leading-5
                text-slate-600
                sm:text-[13px]
              "
            >
              Start free one-to-one online Quran lessons with caring, qualified
              teachers—at a time that works for your family.
            </p>

            {/* FEATURES */}

            <div
              className="
                mx-auto
                mt-2
                grid
                w-full
                max-w-md
                grid-cols-3
                gap-1.5
                text-[10px]
                font-semibold
                text-slate-700
                sm:gap-2
                sm:text-xs
              "
            >
              <span className="whitespace-nowrap rounded-xl bg-blue-50 px-1 py-1.5 sm:px-1.5">
                Qualified
              </span>

              <span className="whitespace-nowrap rounded-xl bg-sky-50 px-1 py-1.5 sm:px-1.5">
                Flexible
              </span>

              <span className="whitespace-nowrap rounded-xl bg-indigo-50 px-1 py-1.5 sm:px-1.5">
                1-to-1
              </span>
            </div>

            {/* =========================================
                SUCCESS MESSAGE
            ========================================= */}

            {submitted ? (
              <p className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                Thank you! We will contact you shortly.
              </p>
            ) : (
              <>
                {/* =========================================
                    STEP DOTS
                ========================================= */}

                <div className="mx-auto mt-3 flex w-full max-w-md items-center justify-center gap-2">
                  {Array.from(
                    {
                      length: TOTAL_STEPS,
                    },
                    (_, index) => index + 1,
                  ).map((dot) => (
                    <span
                      key={dot}
                      className={`h-1.5 rounded-full transition-all ${
                        dot === step
                          ? "w-6 bg-blue-600"
                          : dot < step
                            ? "w-1.5 bg-blue-300"
                            : "w-1.5 bg-slate-200"
                      }`}
                    />
                  ))}

                  <span className="ml-1 text-[10px] font-semibold text-slate-400">
                    Step {step} of {TOTAL_STEPS}
                  </span>
                </div>

                {/* ERROR */}

                {error && (
                  <p className="mx-auto mt-2 w-full max-w-md rounded-xl bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}

                {/* =========================================
                    FORM
                ========================================= */}

                <form
                  onSubmit={handleSubmit}
                  className="mx-auto mt-2.5 w-full max-w-md space-y-2.5"
                >
                  {/* =====================================
                      STEP 1
                  ===================================== */}

                  {step === 1 && (
                    <>
                      {/* NAME */}

                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 flex -translate-y-1/2 items-center text-slate-400 sm:left-4">
                          <UserIcon />
                        </span>

                        <input
                          required
                          name="name"
                          type="text"
                          value={values.name}
                          onChange={(event) =>
                            updateValue("name", event.target.value)
                          }
                          placeholder="Full name"
                          aria-label="Full name"
                          className="
                            w-full
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            py-2.5
                            pl-11
                            pr-3
                            text-sm
                            text-slate-800
                            outline-none
                            transition
                            placeholder:text-slate-400
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-50
                            sm:pl-12
                            sm:pr-4
                          "
                        />
                      </div>

                      {/* EMAIL */}

                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 flex -translate-y-1/2 items-center text-slate-400 sm:left-4">
                          <MailIcon />
                        </span>

                        <input
                          required
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={(event) =>
                            updateValue("email", event.target.value)
                          }
                          placeholder="Email address"
                          aria-label="Email address"
                          className="
                            w-full
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            py-2.5
                            pl-11
                            pr-3
                            text-sm
                            text-slate-800
                            outline-none
                            transition
                            placeholder:text-slate-400
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-50
                            sm:pl-12
                            sm:pr-4
                          "
                        />
                      </div>
                    </>
                  )}

                  {/* =====================================
                      STEP 2
                  ===================================== */}

                  {step === 2 && (
                    <>
                      {/* PHONE */}

                      <div className="flex gap-1.5 sm:gap-2">
                        {/* COUNTRY CODE */}

                        <div className="relative flex w-[72px] shrink-0 items-center rounded-xl border border-slate-200 bg-white sm:w-[82px]">
                          <button
                            type="button"
                            aria-label="Choose country code"
                            aria-expanded={countryOpen}
                            onClick={() => setCountryOpen((value) => !value)}
                            className="flex w-full items-center justify-center px-1 py-2.5 sm:px-1.5"
                          >
                            <img
                              src={selectedPhoneCountry.flag}
                              alt="Selected country flag"
                              className="h-auto w-5 rounded-sm"
                            />

                            <span className="ml-1 text-[11px] text-slate-700 sm:text-xs">
                              {countryCode}
                            </span>

                            <span className="ml-0.5 text-xs text-slate-400 sm:ml-1">
                              ⌄
                            </span>
                          </button>

                          {/* COUNTRY CODE DROPDOWN */}

                          {countryOpen && (
                            <div className="absolute bottom-full left-0 z-50 mb-1 flex w-[170px] max-h-60 overflow-y-auto flex-col rounded-xl border border-slate-200 bg-white p-1 shadow-xl [scrollbar-width:thin]">
                              {freeQuranCountryOptions.map((c) => (
                                <button
                                  key={c.name}
                                  type="button"
                                  aria-label={`Select country code ${c.name} (${c.code})`}
                                  onClick={() => {
                                    setSelectedPhoneCountry(c);
                                    setCountryCode(c.code);
                                    setCountryOpen(false);
                                    updateValue("number", "");
                                  }}
                                  className={`flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-left text-xs ${
                                    selectedPhoneCountry.name === c.name
                                      ? "bg-teal-50 font-semibold text-teal-700"
                                      : "text-slate-700 hover:bg-slate-50"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <img
                                      src={c.flag}
                                      alt={c.name}
                                      className="h-auto w-5 rounded-sm shrink-0"
                                    />
                                    <span className="truncate">{c.name}</span>
                                  </div>
                                  <span className="font-semibold text-slate-500 shrink-0 ml-1">
                                    {c.code}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* PHONE INPUT */}

                        <div className="relative min-w-0 flex-1">
                          <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 flex -translate-y-1/2 items-center text-slate-400 sm:left-4">
                            <PhoneIcon />
                          </span>

                          <input
                            required
                            name="number"
                            type="tel"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={phonePatterns[countryCode]?.maxLength}
                            value={values.number}
                            onChange={(event) =>
                              updateValue(
                                "number",
                                event.target.value
                                  .replace(/\D/g, "")
                                  .slice(
                                    0,
                                    phonePatterns[countryCode]?.maxLength,
                                  ),
                              )
                            }
                            placeholder={
                              phonePatterns[countryCode]?.placeholder
                            }
                            aria-label="WhatsApp number"
                            className="
                              w-full
                              rounded-xl
                              border
                              border-slate-200
                              bg-white
                              py-2.5
                              pl-11
                              pr-3
                              text-sm
                              text-slate-800
                              outline-none
                              transition
                              placeholder:text-slate-400
                              focus:border-blue-500
                              focus:ring-4
                              focus:ring-blue-50
                              sm:pl-12
                            "
                          />
                        </div>
                      </div>

                      {/* PREFERRED CONTACT TIME */}

                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 flex -translate-y-1/2 items-center text-slate-400 sm:left-4">
                          <ClockIcon />
                        </span>

                        <select
                          required
                          name="timing"
                          value={values.timing}
                          onChange={(event) =>
                            updateValue("timing", event.target.value)
                          }
                          aria-label="Preferred contact time"
                          className="
                            w-full
                            appearance-none
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            py-2.5
                            pl-11
                            pr-3
                            text-sm
                            text-slate-700
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-50
                            sm:py-3
                            sm:pl-12
                            sm:pr-4
                          "
                        >
                          <option value="">
                            Select preferred contact time
                          </option>

                          {timings.map((timing) => (
                            <option key={timing} value={timing}>
                              {timing}
                            </option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}

                  {/* =====================================
                      STEP 3
                  ===================================== */}

                  {step === 3 && (
                    <>
                      {/* SUBJECT */}

                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 flex -translate-y-1/2 items-center text-slate-400 sm:left-4">
                          <BookOpenIcon />
                        </span>

                        <select
                          required
                          name="subject"
                          value={values.subject}
                          onChange={(event) =>
                            updateValue("subject", event.target.value)
                          }
                          aria-label="Subject"
                          className="
                            w-full
                            appearance-none
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            py-2.5
                            pl-11
                            pr-3
                            text-sm
                            text-slate-700
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-50
                            sm:py-3
                            sm:pl-12
                            sm:pr-4
                          "
                        >
                          <option value="">Select subject</option>

                          {subjects.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* GRADE */}

                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 flex -translate-y-1/2 items-center text-slate-400 sm:left-4">
                          <GraduationCapIcon />
                        </span>

                        <select
                          required
                          name="grade"
                          value={values.grade}
                          onChange={(event) =>
                            updateValue("grade", event.target.value)
                          }
                          aria-label="Grade"
                          className="
                            w-full
                            appearance-none
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            py-2.5
                            pl-11
                            pr-3
                            text-sm
                            text-slate-700
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-50
                            sm:py-3
                            sm:pl-12
                            sm:pr-4
                          "
                        >
                          <option value="">Select grade</option>

                          {grades.map((grade) => (
                            <option key={grade} value={grade}>
                              {grade}
                            </option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}

                  {/* =====================================
                      BUTTONS
                  ===================================== */}

                  <div className="flex items-stretch gap-2 pt-1">
                    {/* BACK */}

                    {step > 1 && (
                      <button
                        type="button"
                        onClick={handleBack}
                        disabled={loading}
                        className="
                          flex
                          h-14
                          min-h-12
                          w-1/3
                          shrink-0
                          items-center
                          justify-center
                          rounded-lg!
                          border
                          border-slate-200
                          bg-white
                          px-3
                          text-sm
                          font-bold
                          leading-none
                          text-slate-700
                          transition
                          hover:bg-slate-50
                          disabled:cursor-not-allowed
                          disabled:opacity-60
                          sm:h-12
                          sm:min-h-12
                        "
                      >
                        Back
                      </button>
                    )}

                    {/* CONTINUE / SUBMIT */}

                    {step < TOTAL_STEPS ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="
                          theme-btn
                          theme-btn-big
                          inline-flex
                          h-12
                          min-h-12
                          flex-1
                          items-center
                          justify-center
                          !py-0
                          leading-none
                        "
                      >
                        Continue
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={loading}
                        className="
                          theme-btn
                          theme-btn-big
                          inline-flex
                          h-12
                          min-h-12
                          flex-1
                          items-center
                          justify-center
                          !py-0
                          leading-none
                          disabled:cursor-not-allowed
                          disabled:opacity-70
                        "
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
                    )}
                  </div>
                </form>
              </>
            )}

            {/* FOOTER TEXT */}

            <p className="mt-3 text-[10px] text-slate-400 sm:text-xs">
              No commitment · Limited places available
            </p>
          </div>

          {/* =========================================
              IMAGE SIDE
          ========================================= */}

          <div className="relative order-2 hidden min-h-0 overflow-hidden bg-blue-50 md:block md:min-h-[520px]">
            <Image
              src="/assets/img/quran-learning-new.png"
              alt="Quran learning"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-[77%_30%]"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
