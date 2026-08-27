"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

/* =========================================================
   TYPES
========================================================= */

type TutorFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  subjects: string;
  qualification: string;
  experienceYears: string;
  experienceDetails: string;
  introduction: string;
  availability: string;
  preferredTime: string;
};

type PhoneCountryCode = "+44" | "+1" | "+971" | "+64" | "+61" | "+974";

/* =========================================================
   INITIAL VALUES
========================================================= */

const initialValues: TutorFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  subjects: "",
  qualification: "",
  experienceYears: "",
  experienceDetails: "",
  introduction: "",
  availability: "",
  preferredTime: "",
};

/* =========================================================
   FORM SETTINGS
========================================================= */

const TOTAL_STEPS = 4;

/* =========================================================
   STEP FIELDS
========================================================= */

const stepFields: Record<number, (keyof TutorFormValues)[]> = {
  1: ["firstName", "lastName", "email", "phone", "country", "city"],

  2: ["subjects", "qualification", "experienceYears"],

  3: ["experienceDetails", "introduction"],

  4: ["availability", "preferredTime"],
};

/* =========================================================
   STEP LABELS
   ORIGINAL ICONS - NO CHECK ICON
========================================================= */

const stepLabels = [
  {
    title: "Personal Info",
    description: "Tell us about yourself",
    icon: "fa-user",
  },

  {
    title: "Teaching Profile",
    description: "Your teaching expertise",
    icon: "fa-chalkboard-user",
  },

  {
    title: "Experience",
    description: "Share your background",
    icon: "fa-star",
  },

  {
    title: "Availability",
    description: "Choose your schedule",
    icon: "fa-calendar-days",
  },
];

/* =========================================================
   COUNTRY OPTIONS
   ONLY THESE 6 COUNTRIES
========================================================= */

const countryOptions = [
  {
    name: "United Kingdom",
    code: "+44" as PhoneCountryCode,
    flag: "https://flagcdn.com/w80/gb.png",
  },

  {
    name: "United States",
    code: "+1" as PhoneCountryCode,
    flag: "https://flagcdn.com/w80/us.png",
  },

  {
    name: "United Arab Emirates",
    code: "+971" as PhoneCountryCode,
    flag: "https://flagcdn.com/w80/ae.png",
  },

  {
    name: "New Zealand",
    code: "+64" as PhoneCountryCode,
    flag: "https://flagcdn.com/w80/nz.png",
  },

  {
    name: "Australia",
    code: "+61" as PhoneCountryCode,
    flag: "https://flagcdn.com/w80/au.png",
  },

  {
    name: "Qatar",
    code: "+974" as PhoneCountryCode,
    flag: "https://flagcdn.com/w80/qa.png",
  },
];

/* =========================================================
   PHONE PATTERNS
========================================================= */

const phonePatterns: Record<
  PhoneCountryCode,
  {
    maxLength: number;
    placeholder: string;
  }
> = {
  "+44": {
    maxLength: 10,
    placeholder: "7123 456789",
  },

  "+1": {
    maxLength: 10,
    placeholder: "202 555 0123",
  },

  "+971": {
    maxLength: 9,
    placeholder: "50 123 4567",
  },

  "+64": {
    maxLength: 9,
    placeholder: "21 123 4567",
  },

  "+61": {
    maxLength: 9,
    placeholder: "412 345 678",
  },

  "+974": {
    maxLength: 8,
    placeholder: "3312 3456",
  },
};

/* =========================================================
   AVAILABILITY
========================================================= */

const availabilityOptions = [
  "Weekdays",
  "Weekends",
  "Weekdays & Weekends",
  "Flexible",
];

/* =========================================================
   PREFERRED TEACHING TIME
   ONLY 3 OPTIONS
========================================================= */

const preferredTimeOptions = ["Morning", "Evening", "Night"];

/* =========================================================
   INPUT CLASS
   NO OUTLINE
   NO RING
========================================================= */

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm text-gray-800 outline-none ring-0 transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-gray-300 focus:bg-gray-50/70 focus:outline-none focus:ring-0";

/* =========================================================
   MAIN COMPONENT
========================================================= */

const BecomeTutorForm = () => {
  const [step, setStep] = useState(1);

  const [values, setValues] = useState<TutorFormValues>(initialValues);

  const [loading, setLoading] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  /* =======================================================
     COUNTRY DROPDOWN
  ======================================================== */

  const [countryOpen, setCountryOpen] = useState(false);

  /* =======================================================
     PHONE COUNTRY DROPDOWN
  ======================================================== */

  const [phoneCountryOpen, setPhoneCountryOpen] = useState(false);

  /* =======================================================
     DEFAULT PHONE COUNTRY
  ======================================================== */

  const [phoneCountryCode, setPhoneCountryCode] =
    useState<PhoneCountryCode>("+44");

  /* =========================================================
     HANDLE VALUE CHANGE
  ========================================================== */

  const handleChange = (field: keyof TutorFormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  /* =========================================================
     SELECT COUNTRY
  ========================================================== */

  const handleCountrySelect = (countryName: string) => {
    handleChange("country", countryName);

    setCountryOpen(false);
  };

  /* =========================================================
     SELECT PHONE COUNTRY
  ========================================================== */

  const handlePhoneCountrySelect = (code: PhoneCountryCode) => {
    setPhoneCountryCode(code);

    setPhoneCountryOpen(false);

    /* Clear phone when country code changes */

    handleChange("phone", "");
  };

  /* =========================================================
     VALIDATE STEP
  ========================================================== */

  const validateStep = (currentStep: number) => {
    /*
     * ?? [] prevents:
     * "'fields' is possibly 'undefined'"
     */

    const fields = stepFields[currentStep] ?? [];

    for (const field of fields) {
      const value = values[field];

      if (!value || value.trim() === "") {
        toast.error("Please fill in all fields before continuing.");

        return false;
      }
    }

    /* EMAIL VALIDATION */

    if (currentStep === 1) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(values.email)) {
        toast.error("Please enter a valid email address.");

        return false;
      }
    }

    /* PHONE VALIDATION */

    if (currentStep === 1) {
      const settings = phonePatterns[phoneCountryCode];

      if (values.phone.length !== settings.maxLength) {
        toast.error(`Please enter a valid ${phoneCountryCode} phone number.`);

        return false;
      }
    }

    return true;
  };

  /* =========================================================
     NEXT STEP
  ========================================================== */

  const handleNext = () => {
    if (!validateStep(step)) {
      return;
    }

    setStep((previous) => Math.min(previous + 1, TOTAL_STEPS));

    /* Close any open dropdown */

    setCountryOpen(false);
    setPhoneCountryOpen(false);
  };

  /* =========================================================
     PREVIOUS STEP
  ========================================================== */

  const handleBack = () => {
    setStep((previous) => Math.max(previous - 1, 1));

    /* Close dropdowns */

    setCountryOpen(false);
    setPhoneCountryOpen(false);
  };

  /* =========================================================
     SUBMIT
  ========================================================== */

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!validateStep(step)) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/become-a-tutor", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...values,
          phoneCountryCode,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        toast.error(
          result.message || "Something went wrong. Please try again.",
        );

        return;
      }

      toast.success("Thank you! We have received your tutor application.");

      setSubmitted(true);
    } catch (error) {
      console.error(error);

      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     SUCCESS SCREEN
  ========================================================== */

  if (submitted) {
    return (
      <div className="mx-auto w-full max-w-[950px]">
        <div className="relative rounded-[24px] border border-gray-100 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)]">
          <div className="relative px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

            <div className="relative">
              {/* SUCCESS ICON */}

              <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                  <i className="fa-solid fa-check text-2xl" />
                </div>
              </div>

              {/* BADGE */}

              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                <i className="fa-solid fa-circle-check" />
                Application Submitted
              </div>

              <h2 className="mx-auto mb-4 max-w-[600px] text-2xl font-bold text-gray-900 sm:text-3xl">
                Application Received!
              </h2>

              <p className="mx-auto max-w-[600px] text-sm leading-7 text-gray-500 sm:text-base">
                Thanks, {values.firstName}. We&apos;ve received your tutor
                application successfully. Our team will review your application
                and contact you shortly.
              </p>

              <div className="mx-auto mt-8 flex max-w-[520px] items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-5 py-4 text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm">
                  <i className="fa-solid fa-envelope" />
                </div>

                <p className="text-xs leading-5 text-gray-500">
                  A confirmation email has been sent to{" "}
                  <span className="font-semibold text-gray-700">
                    {values.email}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     MAIN FORM
  ========================================================== */

  return (
    <div className="mx-auto w-full max-w-[950px]">
      {/* IMPORTANT:
          overflow-hidden REMOVED
          so country dropdown cannot be clipped
      */}

      <div className="relative rounded-[24px] border border-gray-100 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)]">
        {/* ===================================================
            HEADER
        ==================================================== */}

        <div className="relative overflow-hidden rounded-t-[24px] bg-gray-50 px-6 py-8 text-center sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative flex flex-col items-center">
            {/* HEADING */}

            <div className="flex flex-col items-center">
              {/* JOIN OUR TEAM */}
              <p className="mb-1 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
                Join Our Team
              </p>

              {/* ICON + TITLE */}
              <div className="flex items-center justify-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                  <i className="fa-solid fa-chalkboard-user text-lg" />
                </div>

                <h2 className="text-3xl font-bold leading-none text-gray-900 sm:text-4xl">
                  Become a Tutor
                </h2>
              </div>
            </div>

            {/* DESCRIPTION */}

            <p className="mt-8 max-w-[680px] text-center text-sm leading-6 text-gray-500 sm:mt-7 sm:text-base">
              Share your expertise and help students learn, grow, and achieve
              their goals. Complete the application below to get started.
            </p>
          </div>
        </div>

        {/* ===================================================
            PROGRESS
            ORIGINAL ICONS ALWAYS STAY
            NO TICK ICONS
        ==================================================== */}

        <div className="border-b border-gray-100 px-5 py-6 sm:px-10 sm:py-8">
          <div className="relative">
            {/* PROGRESS LINE */}

            <div className="absolute left-[32px] right-[32px] top-[25px] hidden h-[2px] bg-gray-100 sm:block">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{
                  width: `${((step - 1) / (TOTAL_STEPS - 1)) * 100}%`,
                }}
              />
            </div>

            {/* STEPS */}

            <div className="relative grid grid-cols-4 gap-1 sm:gap-3">
              {stepLabels.map((item, index) => {
                const stepNumber = index + 1;

                const isActive = stepNumber === step;

                const isCompleted = stepNumber < step;

                return (
                  <div
                    key={item.title}
                    className="flex flex-col items-center text-center"
                  >
                    {/* ICON CIRCLE */}

                    <div
                      className={`
                          relative
                          z-10
                          flex
                          h-[50px]
                          w-[50px]
                          items-center
                          justify-center
                          rounded-full
                          border-4
                          border-white
                          transition-all
                          duration-300

                          ${
                            isActive || isCompleted
                              ? "bg-primary text-white"
                              : "bg-gray-100 text-gray-400"
                          }

                          ${
                            isActive
                              ? "scale-105 shadow-lg shadow-primary/25"
                              : ""
                          }
                        `}
                    >
                      {/* SAME ORIGINAL ICON
                            NO CHECK */}

                      <i className={`fa-solid ${item.icon}`} />
                    </div>

                    {/* STEP TEXT */}

                    <div className="mt-3">
                      <p
                        className={`
                            text-[11px]
                            font-bold
                            sm:text-sm

                            ${
                              isActive || isCompleted
                                ? "text-gray-900"
                                : "text-gray-400"
                            }
                          `}
                      >
                        {item.title}
                      </p>

                      <p className="mt-1 hidden text-[11px] text-gray-400 sm:block">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* MOBILE PROGRESS */}

          <div className="mt-6 sm:hidden">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-gray-400">
                Step {step} of {TOTAL_STEPS}
              </span>

              <span className="text-xs font-semibold text-primary">
                {Math.round((step / TOTAL_STEPS) * 100)}% Complete
              </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{
                  width: `${(step / TOTAL_STEPS) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* ===================================================
            FORM CONTENT
        ==================================================== */}

        <div className="relative px-5 py-8 sm:px-10 sm:py-10 lg:px-12">
          {/* =================================================
              STEP HEADING
          ================================================== */}

          <div className="mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Step {step} of {TOTAL_STEPS}
            </div>

            <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
              {step === 1 && "Tell Us About Yourself"}

              {step === 2 && "Your Teaching Profile"}

              {step === 3 && "Tell Us About Your Experience"}

              {step === 4 && "Your Teaching Availability"}
            </h3>

            <p className="mt-2 max-w-[650px] text-sm leading-6 text-gray-500">
              {step === 1 &&
                "Please provide your basic information so we can get in touch with you."}

              {step === 2 &&
                "Tell us about your subjects, qualifications, and teaching experience."}

              {step === 3 &&
                "Share your teaching background and introduce yourself to our team."}

              {step === 4 &&
                "Let us know when you are available to teach students."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* =================================================
                STEP 1
            ================================================== */}

            {step === 1 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* FIRST NAME */}

                <FormField label="First Name" icon="fa-user" required>
                  <input
                    type="text"
                    name="firstName"
                    value={values.firstName}
                    onChange={(event) =>
                      handleChange("firstName", event.target.value)
                    }
                    placeholder="Enter your first name"
                    className={inputClass}
                  />
                </FormField>

                {/* LAST NAME */}

                <FormField label="Last Name" icon="fa-user" required>
                  <input
                    type="text"
                    name="lastName"
                    value={values.lastName}
                    onChange={(event) =>
                      handleChange("lastName", event.target.value)
                    }
                    placeholder="Enter your last name"
                    className={inputClass}
                  />
                </FormField>

                {/* EMAIL */}

                <FormField
                  label="Email Address"
                  icon="fa-envelope"
                  required
                  helper="We will send your application confirmation here."
                >
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </FormField>

                {/* PHONE */}

                <FormField
                  label="Phone / WhatsApp"
                  icon="fa-phone"
                  required
                  helper="Select your country code and enter your WhatsApp number."
                >
                  <div className="flex gap-1.5 sm:gap-2">
                    {/* PHONE COUNTRY CODE */}

                    <div className="relative z-[100] flex w-[82px] shrink-0 items-center rounded-xl border border-gray-200 bg-gray-50/70 sm:w-[92px]">
                      <button
                        type="button"
                        aria-label="Choose phone country code"
                        aria-expanded={phoneCountryOpen}
                        onClick={() => {
                          setPhoneCountryOpen((value) => !value);

                          setCountryOpen(false);
                        }}
                        className="flex h-full w-full items-center justify-center px-1.5 py-2.5 outline-none focus:outline-none focus:ring-0"
                      >
                        <img
                          src={
                            countryOptions.find(
                              (country) => country.code === phoneCountryCode,
                            )?.flag
                          }
                          alt="Selected country flag"
                          className="h-auto w-5 rounded-sm"
                        />

                        <span className="ml-1 text-[11px] font-medium text-gray-700 sm:text-xs">
                          {phoneCountryCode}
                        </span>

                        <span className="ml-0.5 text-xs text-gray-400">⌄</span>
                      </button>

                      {/* PHONE CODE DROPDOWN */}

                      {phoneCountryOpen && (
                        <div
                          className="
                            absolute
                            bottom-full
                            left-0
                            z-[9999]
                            mb-2
                            w-[160px]
                            rounded-xl
                            border
                            border-gray-200
                            bg-white
                            p-1.5
                            shadow-[0_15px_40px_rgba(0,0,0,0.12)]
                          "
                        >
                          {countryOptions.map((country) => (
                            <button
                              key={country.code}
                              type="button"
                              onClick={() =>
                                handlePhoneCountrySelect(country.code)
                              }
                              className="
                                  flex
                                  w-full
                                  items-center
                                  gap-2
                                  rounded-lg
                                  px-2.5
                                  py-2.5
                                  text-left
                                  text-xs
                                  text-gray-700
                                  outline-none
                                  transition-colors
                                  hover:bg-blue-50
                                  focus:outline-none
                                  focus:ring-0
                                "
                            >
                              <img
                                src={country.flag}
                                alt={`${country.name} flag`}
                                className="h-auto w-5 shrink-0 rounded-sm"
                              />

                              <span className="font-medium">
                                {country.code}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PHONE INPUT
                        NO ICON */}

                    <input
                      required
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={phonePatterns[phoneCountryCode].maxLength}
                      value={values.phone}
                      onChange={(event) =>
                        handleChange(
                          "phone",
                          event.target.value
                            .replace(/\D/g, "")
                            .slice(
                              0,
                              phonePatterns[phoneCountryCode].maxLength,
                            ),
                        )
                      }
                      placeholder={phonePatterns[phoneCountryCode].placeholder}
                      aria-label="WhatsApp number"
                      className={inputClass}
                    />
                  </div>
                </FormField>

                {/* =================================================
                    COUNTRY
                ================================================== */}

                <FormField label="Country" icon="fa-globe" required>
                  <div className="relative z-[200]">
                    {/* COUNTRY SELECT BUTTON */}

                    <button
                      type="button"
                      aria-label="Select country"
                      aria-expanded={countryOpen}
                      onClick={() => {
                        setCountryOpen((value) => !value);

                        setPhoneCountryOpen(false);
                      }}
                      className={`${inputClass} flex cursor-pointer items-center justify-between text-left`}
                    >
                      <span
                        className={
                          values.country ? "text-gray-800" : "text-gray-400"
                        }
                      >
                        {values.country || "Select your country"}
                      </span>

                      <span className="ml-3 shrink-0 text-xs text-gray-400">
                        <i className="fa-solid fa-chevron-down" />
                      </span>
                    </button>

                    {/* =================================================
                        COUNTRY DROPDOWN
                        ALL 6 COUNTRIES
                        NO SCROLLBAR
                        HIGH Z-INDEX
                    ================================================== */}

                    {countryOpen && (
                      <div
                        className="
                          absolute
                          left-0
                          right-0
                          top-full
                          z-[9999]
                          mt-2
                          rounded-xl
                          border
                          border-gray-200
                          bg-white
                          p-1.5
                          shadow-[0_15px_40px_rgba(0,0,0,0.12)]
                        "
                      >
                        {countryOptions.map((country) => (
                          <button
                            key={country.name}
                            type="button"
                            onClick={() => handleCountrySelect(country.name)}
                            className="
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-lg
                                px-3
                                py-3
                                text-left
                                text-sm
                                text-gray-700
                                outline-none
                                transition-colors
                                hover:bg-blue-50
                                focus:outline-none
                                focus:ring-0
                              "
                          >
                            <img
                              src={country.flag}
                              alt={`${country.name} flag`}
                              className="h-auto w-6 shrink-0 rounded-sm"
                            />

                            <span className="font-medium">{country.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </FormField>

                {/* CITY */}

                <FormField label="City" icon="fa-location-dot" required>
                  <input
                    type="text"
                    name="city"
                    value={values.city}
                    onChange={(event) =>
                      handleChange("city", event.target.value)
                    }
                    placeholder="Enter your city"
                    className={inputClass}
                  />
                </FormField>
              </div>
            )}

            {/* =================================================
                STEP 2
            ================================================== */}

            {step === 2 && (
              <div className="space-y-7">
                {/* SUBJECTS */}

                <FormField
                  label="Subjects You Can Teach"
                  icon="fa-book-open"
                  required
                  helper="You can mention multiple subjects separated by commas."
                >
                  <input
                    type="text"
                    name="subjects"
                    value={values.subjects}
                    onChange={(event) =>
                      handleChange("subjects", event.target.value)
                    }
                    placeholder="e.g. Quran, Math, English"
                    className={inputClass}
                  />
                </FormField>

                {/* QUALIFICATION */}

                <FormField
                  label="Academic / Professional Qualification"
                  icon="fa-graduation-cap"
                  required
                >
                  <input
                    type="text"
                    name="qualification"
                    value={values.qualification}
                    onChange={(event) =>
                      handleChange("qualification", event.target.value)
                    }
                    placeholder="e.g. BSc Mathematics"
                    className={inputClass}
                  />
                </FormField>

                {/* EXPERIENCE */}

                <FormField
                  label="Teaching Experience"
                  icon="fa-briefcase"
                  required
                  helper="Please mention your total teaching experience."
                >
                  <input
                    type="text"
                    name="experienceYears"
                    value={values.experienceYears}
                    onChange={(event) =>
                      handleChange("experienceYears", event.target.value)
                    }
                    placeholder="e.g. 3 years"
                    className={inputClass}
                  />
                </FormField>
              </div>
            )}

            {/* =================================================
                STEP 3
            ================================================== */}

            {step === 3 && (
              <div className="space-y-7">
                {/* EXPERIENCE DETAILS */}

                <FormField
                  label="Teaching Experience Details"
                  icon="fa-file-lines"
                  required
                  helper="Tell us about your previous teaching experience."
                >
                  <textarea
                    rows={6}
                    name="experienceDetails"
                    value={values.experienceDetails}
                    onChange={(event) =>
                      handleChange("experienceDetails", event.target.value)
                    }
                    placeholder="Tell us about your teaching background..."
                    className={`${inputClass} resize-none`}
                  />
                </FormField>

                {/* INTRODUCTION */}

                <FormField
                  label="Short Introduction"
                  icon="fa-comment-dots"
                  required
                  helper="Introduce yourself and tell us why you would be a great tutor."
                >
                  <textarea
                    rows={6}
                    name="introduction"
                    value={values.introduction}
                    onChange={(event) =>
                      handleChange("introduction", event.target.value)
                    }
                    placeholder="Introduce yourself in a few sentences..."
                    className={`${inputClass} resize-none`}
                  />
                </FormField>
              </div>
            )}

            {/* =================================================
                STEP 4
            ================================================== */}

            {step === 4 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* GENERAL AVAILABILITY */}

                <FormField
                  label="General Availability"
                  icon="fa-calendar-check"
                  required
                >
                  <div className="relative">
                    <select
                      name="availability"
                      value={values.availability}
                      onChange={(event) =>
                        handleChange("availability", event.target.value)
                      }
                      className={`${inputClass} cursor-pointer appearance-none pr-11`}
                    >
                      <option value="">Select availability</option>

                      {availabilityOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                      <i className="fa-solid fa-chevron-down" />
                    </span>
                  </div>
                </FormField>

                {/* =================================================
                    PREFERRED TEACHING TIME
                    MORNING / EVENING / NIGHT ONLY
                ================================================== */}

                <FormField
                  label="Preferred Teaching Time"
                  icon="fa-clock"
                  required
                >
                  <div className="relative">
                    <select
                      name="preferredTime"
                      value={values.preferredTime}
                      onChange={(event) =>
                        handleChange("preferredTime", event.target.value)
                      }
                      className={`${inputClass} cursor-pointer appearance-none pr-11`}
                    >
                      <option value="">Select preferred time</option>

                      {preferredTimeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                      <i className="fa-solid fa-chevron-down" />
                    </span>
                  </div>
                </FormField>

                {/* INFO CARD */}

                <div className="md:col-span-2">
                  <div className="flex gap-4 rounded-2xl border border-primary/10 bg-primary/5 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                      <i className="fa-solid fa-lightbulb" />
                    </div>

                    <div>
                      <h4 className="mb-1 text-sm font-bold text-gray-900">
                        Choose a time that works best for you
                      </h4>

                      <p className="text-sm leading-6 text-gray-500">
                        Let us know when you prefer to teach. Our team will
                        contact you to discuss suitable opportunities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================
                NAVIGATION BUTTONS
            ================================================== */}

            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-gray-100 pt-7 sm:flex-row sm:items-center sm:justify-between">
              {/* BACK BUTTON */}

              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={loading}
                  className="
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-gray-200
                    bg-white
                    px-6
                    text-sm
                    font-semibold
                    text-gray-700
                    outline-none
                    transition-all
                    hover:border-gray-300
                    hover:bg-gray-50
                    focus:outline-none
                    focus:ring-0
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >
                  <i className="fa-solid fa-arrow-left text-xs" />
                  Back
                </button>
              ) : (
                <div />
              )}

              {/* CONTINUE */}

              {step < TOTAL_STEPS ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={loading}
                  className="
                    theme-btn
                    theme-btn-medium
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-3
                    !rounded-xl
                    !px-8
                    outline-none
                    focus:outline-none
                    focus:ring-0
                  "
                >
                  Continue
                  <i className="fa-solid fa-arrow-right text-xs" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    theme-btn
                    theme-btn-medium
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-3
                    !rounded-xl
                    !px-8
                    outline-none
                    focus:outline-none
                    focus:ring-0
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {loading ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin text-xs" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application
                      <i className="fa-solid fa-paper-plane text-xs" />
                    </>
                  )}
                </button>
              )}
            </div>

            {/* PRIVACY */}

            <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
              <i className="fa-solid fa-lock" />

              <span>
                Your information is safe and will only be used to review your
                tutor application.
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   FORM FIELD
   ICON + LABEL + STAR = SAME ROW
========================================================= */

const FormField = ({
  label,
  icon,
  required = false,
  helper,
  children,
}: {
  label: string;
  icon: string;
  required?: boolean;
  helper?: string;
  children: ReactNode;
}) => {
  return (
    <div className="w-full">
      {/* =================================================
          ICON + LABEL SAME ROW
      ================================================== */}

      <div className="mb-2.5 flex w-full items-center gap-2">
        {/* ICON */}

        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-primary">
          <i className={`fa-solid ${icon} text-sm`} />
        </span>

        {/* LABEL */}

        <label className="m-0 flex items-center text-sm font-semibold leading-5 text-gray-800">
          <span>{label}</span>

          {required && <span className="ml-0.5 text-primary">*</span>}
        </label>
      </div>

      {/* FIELD */}

      {children}

      {/* HELPER TEXT */}

      {helper && (
        <p className="mt-2 text-xs leading-5 text-gray-400">{helper}</p>
      )}
    </div>
  );
};

export default BecomeTutorForm;
