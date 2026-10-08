"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useCustomContext } from "@/context/context";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

/* =========================================================
   TYPES & COUNTRY DEFINITIONS (100% MATCHING TUTOR FORM)
========================================================= */

type PhoneCountryCode = "+44" | "+1" | "+971" | "+64" | "+61" | "+974";

type CountryOption = {
  name: string;
  code: PhoneCountryCode;
  flag: string;
};

const countryOptions: CountryOption[] = [
  {
    name: "United States",
    code: "+1",
    flag: "https://flagcdn.com/w80/us.png",
  },
  {
    name: "United Kingdom",
    code: "+44",
    flag: "https://flagcdn.com/w80/gb.png",
  },
  {
    name: "Canada",
    code: "+1",
    flag: "https://flagcdn.com/w80/ca.png",
  },
  {
    name: "United Arab Emirates",
    code: "+971",
    flag: "https://flagcdn.com/w80/ae.png",
  },
  {
    name: "Australia",
    code: "+61",
    flag: "https://flagcdn.com/w80/au.png",
  },
  {
    name: "New Zealand",
    code: "+64",
    flag: "https://flagcdn.com/w80/nz.png",
  },
  {
    name: "Qatar",
    code: "+974",
    flag: "https://flagcdn.com/w80/qa.png",
  },
];

const availableCurriculumCountries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Qatar",
  "New Zealand",
  "Other / International",
];

const availableSubjects = [
  "Biology",
  "Chemistry",
  "English",
  "General Science",
  "Mathematics",
  "Physics",
  "Computer Science",
  "Islamic Studies & Quran",
  "Other",
];

const availableGrades = [
  "Pre-K / Reception",
  "Kindergarten / Year 1",
  "Grade 1 / Year 2",
  "Grade 2 / Year 3",
  "Grade 3 / Year 4",
  "Grade 4 / Year 5",
  "Grade 5 / Year 6",
  "Grade 6 / Year 7",
  "Grade 7 / Year 8",
  "Grade 8 / Year 9",
  "Grade 9 / Year 10",
  "Grade 10 / Year 11 (IGCSE / GCSE)",
  "Grade 11 / Year 12 (AS / AP)",
  "Grade 12 / Year 13 (A2 / IB)",
  "College / University",
];

const roleOptions = [
  { id: "Student", label: "Student", icon: "fa-user-graduate" },
  { id: "Parent", label: "Parent / Guardian", icon: "fa-people-roof" },
  { id: "Adult Learner", label: "Adult Learner", icon: "fa-book-open-reader" },
];

const phonePatterns: Record<
  PhoneCountryCode,
  {
    maxLength: number;
    placeholder: string;
  }
> = {
  "+1": { maxLength: 10, placeholder: "202 555 0123" },
  "+44": { maxLength: 10, placeholder: "7123 456789" },
  "+971": { maxLength: 9, placeholder: "50 123 4567" },
  "+61": { maxLength: 9, placeholder: "412 345 678" },
  "+64": { maxLength: 9, placeholder: "21 123 4567" },
  "+974": { maxLength: 8, placeholder: "3312 3456" },
};

/* Sharp Corners Input Class Matching BecomeTutorForm */
const inputClass =
  "w-full rounded-none! border border-[#012454]/20 bg-white px-4 py-2.5 text-sm! text-[#012454] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[#07B79A] focus:border-[#07B79A] focus:ring-1 focus:ring-[#07B79A] font-['Inter',sans-serif]!";

/* =========================================================
   MAIN COMPONENT
========================================================= */

const AssessmentModal = () => {
  const { isAssessmentModalOpen, closeAssessmentModal, assessmentData } =
    useCustomContext();

  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form values
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("Student");

  // Step 2 values (Pre-filled from context)
  const [country, setCountry] = useState("United States");
  const [subject, setSubject] = useState("Biology");
  const [grade, setGrade] = useState("Grade 9");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");

  // Dropdown states
  const [phoneCountryOpen, setPhoneCountryOpen] = useState(false);
  const [selectedPhoneCountry, setSelectedPhoneCountry] =
    useState<CountryOption>(
      countryOptions[0] ?? {
        name: "United States",
        code: "+1",
        flag: "https://flagcdn.com/w80/us.png",
      }
    );
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [subjectDropdownOpen, setSubjectDropdownOpen] = useState(false);
  const [gradeDropdownOpen, setGradeDropdownOpen] = useState(false);

  // Whenever modal opens or assessmentData changes, sync pre-filled values
  useEffect(() => {
    if (isAssessmentModalOpen) {
      if (assessmentData?.country) {
        setCountry(assessmentData.country);
        const matchPhoneCountry = countryOptions.find((c) =>
          assessmentData.country?.toLowerCase().includes(c.name.toLowerCase())
        );
        if (matchPhoneCountry) {
          setSelectedPhoneCountry(matchPhoneCountry);
        }
      }
      if (assessmentData?.subject) {
        setSubject(assessmentData.subject);
      }
      if (assessmentData?.grade) {
        setGrade(assessmentData.grade);
      }
      if (assessmentData?.category) {
        setCategory(assessmentData.category);
      } else {
        setCategory("");
      }
      if (assessmentData?.topic) {
        setTopic(assessmentData.topic);
      } else {
        setTopic("");
      }
    }
  }, [isAssessmentModalOpen, assessmentData]);

  // Reset form when modal closes completely
  const handleModalClose = () => {
    closeAssessmentModal();
    setTimeout(() => {
      setStep(1);
      setSubmitted(false);
      setPhoneCountryOpen(false);
      setCountryDropdownOpen(false);
      setSubjectDropdownOpen(false);
      setGradeDropdownOpen(false);
    }, 300);
  };

  const validateStep1 = () => {
    if (!firstName.trim() || !lastName.trim()) {
      toast.error("Please enter your first and last name.");
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    if (!phone.trim()) {
      toast.error("Please enter your phone number.");
      return false;
    }
    const settings = phonePatterns[selectedPhoneCountry.code];
    if (settings && phone.length < 7) {
      toast.error(`Please enter a valid phone number.`);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!country.trim() || !subject.trim() || !grade.trim()) {
      toast.error("Please ensure Country, Subject, and Grade are specified.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        studentName: `${firstName.trim()} ${lastName.trim()}`,
        email: email.trim().toLowerCase(),
        phone: `${selectedPhoneCountry.code} ${phone.trim()}`,
        parentOrStudent: role,
        country: country.trim(),
        subject: subject.trim(),
        level: grade.trim(),
        category: category.trim() || "General Curriculum",
        topic: topic.trim() || "Full Subject Assessment & Trial",
        breakdown:
          topic.trim() || category.trim()
            ? `Skill: ${topic.trim()} [${category.trim()}]`
            : "Complimentary 1-to-1 Trial & Assessment",
        notes: notes.trim(),
      };

      const response = await fetch("/api/curriculum-enrollment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(
          data.message || "Could not submit your request. Please try again."
        );
        return;
      }

      setSubmitted(true);
      toast.success("Free Assessment booked successfully!");
    } catch (error) {
      console.error("Assessment submission error:", error);
      toast.error("Failed to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={isAssessmentModalOpen}
      onOpenChange={(open) => {
        if (!open) handleModalClose();
      }}
    >
      <AnimatePresence>
        {isAssessmentModalOpen && (
          <DialogContent className="max-w-3xl! p-0 overflow-hidden border border-[#012454]/15 bg-white shadow-[0_25px_70px_rgba(1,36,84,0.18)] rounded-none!">
            {/* Top Accent Gradient Bar Matching Tutor Form */}
            <div className="relative h-2 w-full overflow-hidden bg-gradient-to-r from-[#012454] via-[#07B79A] to-[#012454]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "linear",
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent w-1/2"
              />
            </div>

            {/* =========================================================
                SUCCESS SCREEN (100% MATCHING TUTOR FORM DESIGN)
            ========================================================= */}
            {submitted ? (
              <div className="p-8 sm:p-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-none! bg-[#07B79A] text-white shadow-lg">
                  <i className="fa-solid fa-check text-2xl" />
                </div>

                <span className="mt-4 inline-block rounded-none! bg-[#07B79A]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#012454]">
                  Booking Confirmed
                </span>

                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#012454] font-['Oswald',sans-serif]!">
                  Thank You, {firstName}!
                </h3>

                <p className="mt-2 text-sm text-[#012454]/80 max-w-md mx-auto leading-relaxed">
                  Your complimentary 1-to-1 learning assessment for{" "}
                  <strong className="text-[#07B79A]">
                    {grade} {subject} ({country})
                  </strong>{" "}
                  has been received. Our academic coordinator will contact you via WhatsApp / Email within 24 hours.
                </p>

                {/* Booking summary box */}
                <div className="mt-6 rounded-none! border border-[#012454]/15 bg-[#F4F7FC] p-4 text-left max-w-md mx-auto text-xs sm:text-sm space-y-1.5">
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Target Subject:</span>
                    <strong className="text-[#012454]">{subject}</strong>
                  </div>
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Grade / Level:</span>
                    <strong className="text-[#012454]">{grade}</strong>
                  </div>
                  {category && (
                    <div className="flex justify-between text-[#012454]/70">
                      <span>Category:</span>
                      <strong className="text-[#012454] truncate max-w-[200px]">{category}</strong>
                    </div>
                  )}
                  {topic && (
                    <div className="flex justify-between text-[#012454]/70">
                      <span>Topic / Skill:</span>
                      <strong className="text-[#07B79A] truncate max-w-[200px]">{topic}</strong>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleModalClose}
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-none! bg-[#012454] px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md cursor-pointer"
                  >
                    <motion.span
                      variants={{
                        initial: { scaleX: 0, transformOrigin: "left" },
                        hover: { scaleX: 1, transformOrigin: "left" },
                      }}
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute inset-0 bg-[#07B79A]"
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      <span>Done</span>
                      <i className="fa-solid fa-chevron-right text-[10px]" />
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              /* =========================================================
                  2-STEP ASSESSMENT FORM
              ========================================================= */
              <div className="relative">
                {/* Header Card With Brand Accent */}
                <div className="relative border-b border-[#012454]/10 bg-gradient-to-r from-[#F4F7FC] via-white to-[#F0FAF8] px-6! py-5! sm:px-8! text-center">
                  <div className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-3 py-1 mb-2 w-fit!">
                    <span className="h-2 w-2 rounded-full bg-[#07B79A] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#108E85]">
                      1-to-1 Online Tutoring
                    </span>
                  </div>

                  <DialogHeader className="pt-2 flex flex-col justify-center items-center">
                    <DialogTitle className="text-2xl sm:text-3xl font-bold text-[#012454] font-['Oswald',sans-serif]! tracking-tight">
                      Book a Free Assessment & Trial
                    </DialogTitle>
                    <DialogDescription className="mt-0.5 text-xs sm:text-sm text-[#012454]/75">
                      {step === 1
                        ? "Step 1: Enter student / parent contact info to get started."
                        : "Step 2: Confirm curriculum, subject, and topic preferences."}
                    </DialogDescription>
                  </DialogHeader>
                </div>

                {/* Top Stepper Track (100% Matching BecomeTutorForm Stepper) */}
                <div className="border-b border-[#012454]/10 bg-white px-6 py-4 sm:px-12">
                  <div className="relative max-w-md mx-auto">
                    {/* Background Connecting Track */}
                    <div className="absolute left-[32px] right-[32px] top-[18px] h-[3px] bg-slate-200">
                      <div
                        className="h-full bg-[#07B79A] transition-all duration-500 ease-out"
                        style={{ width: `${step === 1 ? "0%" : "100%"}` }}
                      />
                    </div>

                    {/* Stepper Grid (2 Steps) */}
                    <div className="relative flex justify-between">
                      {/* Step 1 Pill */}
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="group flex flex-col items-center text-center transition-all focus:outline-none"
                      >
                        <div
                          className={`relative z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-none! border-2 transition-all duration-300 ${step === 1
                            ? "border-[#07B79A] bg-[#012454] text-white shadow-md scale-105"
                            : "border-[#07B79A] bg-[#07B79A] text-white cursor-pointer hover:scale-105"
                            }`}
                        >
                          {step > 1 ? (
                            <i className="fa-solid fa-check text-xs sm:text-sm" />
                          ) : (
                            <i className="fa-solid fa-user text-xs" />
                          )}
                        </div>
                        <div className="mt-1.5">
                          <p
                            className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider font-['Oswald',sans-serif]! ${step === 1 ? "text-[#012454]" : "text-[#07B79A]"
                              }`}
                          >
                            Personal Info
                          </p>
                          <span className="text-[10px] text-[#012454]/60">Step 01</span>
                        </div>
                      </button>

                      {/* Step 2 Pill */}
                      <button
                        type="button"
                        onClick={() => {
                          if (validateStep1()) setStep(2);
                        }}
                        className="group flex flex-col items-center text-center transition-all focus:outline-none"
                      >
                        <div
                          className={`relative z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-none! border-2 transition-all duration-300 ${step === 2
                            ? "border-[#07B79A] bg-[#012454] text-white shadow-md scale-105"
                            : "border-slate-200 bg-slate-100 text-[#012454]/40"
                            }`}
                        >
                          <i className="fa-solid fa-graduation-cap text-xs" />
                        </div>
                        <div className="mt-1.5">
                          <p
                            className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider font-['Oswald',sans-serif]! ${step === 2 ? "text-[#012454]" : "text-[#012454]/50"
                              }`}
                          >
                            Learning Details
                          </p>
                          <span className="text-[10px] text-[#012454]/60">Step 02</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Form Content Body */}
                <div className="px-6 py-6 sm:px-10 max-h-[calc(85vh-180px)] overflow-y-auto [scrollbar-color:#07B79A_#f1f5f9] [scrollbar-width:thin]">
                  {/* =========================================================
                      STEP 1: PERSONAL CONTACT DETAILS
                  ========================================================= */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {/* Learner Role Selector */}
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]! mb-2 block">
                          I Am Inquiring As <span className="text-red-500">*</span>
                        </label>
                        <div className="grid grid-cols-3 gap-2.5">
                          {roleOptions.map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => setRole(r.id)}
                              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-none! border text-xs font-bold transition-all cursor-pointer ${role === r.id
                                ? "border-[#07B79A] bg-[#012454] text-white shadow-sm"
                                : "border-[#012454]/20 bg-white text-[#012454] hover:border-[#07B79A]"
                                }`}
                            >
                              <i className={`fa-solid ${r.icon} text-xs ${role === r.id ? "text-[#07B79A]" : ""}`} />
                              <span className="truncate">{r.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* First & Last Name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <div className="mb-1.5 flex items-center gap-2">
                            <i className="fa-solid fa-user text-[11px] text-[#07B79A]" />
                            <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                              First Name <span className="text-red-500">*</span>
                            </label>
                          </div>
                          <input
                            type="text"
                            placeholder="e.g. John"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className={inputClass}
                            required
                          />
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center gap-2">
                            <i className="fa-solid fa-user text-[11px] text-[#07B79A]" />
                            <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                              Last Name <span className="text-red-500">*</span>
                            </label>
                          </div>
                          <input
                            type="text"
                            placeholder="e.g. Doe"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className={inputClass}
                            required
                          />
                        </div>
                      </div>

                      {/* Email & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <div className="mb-1.5 flex items-center gap-2">
                            <i className="fa-solid fa-envelope text-[11px] text-[#07B79A]" />
                            <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                              Email Address <span className="text-red-500">*</span>
                            </label>
                          </div>
                          <input
                            type="email"
                            placeholder="student@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputClass}
                            required
                          />
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center gap-2">
                            <i className="fa-solid fa-phone text-[11px] text-[#07B79A]" />
                            <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                              Phone / WhatsApp <span className="text-red-500">*</span>
                            </label>
                          </div>
                          <div className="flex gap-2">
                            {/* Flag Country Dropdown */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setPhoneCountryOpen(!phoneCountryOpen)}
                                className="flex h-[42px] w-[100px] shrink-0 items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-2.5 text-xs font-bold text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
                              >
                                <img
                                  src={selectedPhoneCountry.flag}
                                  alt={selectedPhoneCountry.name}
                                  className="h-3.5 w-5 rounded-none! object-cover"
                                />
                                <span>{selectedPhoneCountry.code}</span>
                                <i className="fa-solid fa-chevron-down text-[9px] text-[#012454]/60" />
                              </button>

                              {phoneCountryOpen && (
                                <div className="absolute left-0 top-full z-[100] mt-1 w-52 rounded-none! border border-[#012454]/20 bg-white py-1 shadow-2xl">
                                  {countryOptions.map((c) => (
                                    <button
                                      key={c.name}
                                      type="button"
                                      onClick={() => {
                                        setSelectedPhoneCountry(c);
                                        setPhoneCountryOpen(false);
                                      }}
                                      className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${selectedPhoneCountry.name === c.name
                                        ? "bg-[#07B79A]/15 font-bold"
                                        : ""
                                        }`}
                                    >
                                      <img
                                        src={c.flag}
                                        alt={c.name}
                                        className="h-3.5 w-5 rounded-none! object-cover"
                                      />
                                      <span className="flex-1 truncate">{c.name}</span>
                                      <span className="font-bold text-[#07B79A]">{c.code}</span>
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Phone Input */}
                            <input
                              type="tel"
                              placeholder={
                                phonePatterns[selectedPhoneCountry.code]?.placeholder ||
                                "12345678"
                              }
                              value={phone}
                              maxLength={
                                phonePatterns[selectedPhoneCountry.code]?.maxLength || 12
                              }
                              onChange={(e) =>
                                setPhone(e.target.value.replace(/\D/g, ""))
                              }
                              className={inputClass}
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {/* Step 1 Actions */}
                      <div className="pt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-none! bg-[#012454] px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md cursor-pointer transition-all"
                        >
                          <motion.span
                            variants={{
                              initial: { scaleX: 0, transformOrigin: "left" },
                              hover: { scaleX: 1, transformOrigin: "left" },
                            }}
                            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                            className="absolute inset-0 bg-[#07B79A]"
                          />
                          <span className="relative z-10 flex items-center gap-2">
                            <span>Next: Curriculum & Topic</span>
                            <i className="fa-solid fa-arrow-right text-[10px]" />
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* =========================================================
                      STEP 2: CURRICULUM, SUBJECT, CATEGORY, TOPIC
                  ========================================================= */}
                  {step === 2 && (
                    <motion.form
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.25 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      {/* Country & Subject Pre-filled & Editable */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Country */}
                        <div>
                          <div className="mb-1.5 flex items-center gap-2">
                            <i className="fa-solid fa-globe text-[11px] text-[#07B79A]" />
                            <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                              Curriculum Country <span className="text-red-500">*</span>
                            </label>
                          </div>
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => {
                                setCountryDropdownOpen(!countryDropdownOpen);
                                setSubjectDropdownOpen(false);
                                setGradeDropdownOpen(false);
                              }}
                              className="flex h-[42px] w-full items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
                            >
                              <span className="font-medium truncate">{country}</span>
                              <i className="fa-solid fa-chevron-down text-xs text-[#012454]/60" />
                            </button>

                            {countryDropdownOpen && (
                              <div className="absolute left-0 top-full z-[100] mt-1 max-h-52 w-full overflow-y-auto rounded-none! border border-[#012454]/20 bg-white py-1 shadow-2xl">
                                {availableCurriculumCountries.map((c) => (
                                  <button
                                    key={c}
                                    type="button"
                                    onClick={() => {
                                      setCountry(c);
                                      setCountryDropdownOpen(false);
                                    }}
                                    className={`flex w-full items-center px-3 py-1.5 text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${country === c ? "bg-[#07B79A]/15 font-bold" : ""
                                      }`}
                                  >
                                    {c}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Subject */}
                        <div>
                          <div className="mb-1.5 flex items-center gap-2">
                            <i className="fa-solid fa-book-open text-[11px] text-[#07B79A]" />
                            <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                              Subject <span className="text-red-500">*</span>
                            </label>
                          </div>
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => {
                                setSubjectDropdownOpen(!subjectDropdownOpen);
                                setCountryDropdownOpen(false);
                                setGradeDropdownOpen(false);
                              }}
                              className="flex h-[42px] w-full items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
                            >
                              <span className="font-medium truncate">{subject}</span>
                              <i className="fa-solid fa-chevron-down text-xs text-[#012454]/60" />
                            </button>

                            {subjectDropdownOpen && (
                              <div className="absolute left-0 top-full z-[100] mt-1 max-h-52 w-full overflow-y-auto rounded-none! border border-[#012454]/20 bg-white py-1 shadow-2xl">
                                {availableSubjects.map((s) => (
                                  <button
                                    key={s}
                                    type="button"
                                    onClick={() => {
                                      setSubject(s);
                                      setSubjectDropdownOpen(false);
                                    }}
                                    className={`flex w-full items-center px-3 py-1.5 text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${subject === s ? "bg-[#07B79A]/15 font-bold" : ""
                                      }`}
                                  >
                                    {s}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Grade / Class */}
                      <div>
                        <div className="mb-1.5 flex items-center gap-2">
                          <i className="fa-solid fa-graduation-cap text-[11px] text-[#07B79A]" />
                          <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                            Grade / Class Level <span className="text-red-500">*</span>
                          </label>
                        </div>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setGradeDropdownOpen(!gradeDropdownOpen);
                              setCountryDropdownOpen(false);
                              setSubjectDropdownOpen(false);
                            }}
                            className="flex h-[42px] w-full items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
                          >
                            <span className="font-medium truncate">{grade}</span>
                            <i className="fa-solid fa-chevron-down text-xs text-[#012454]/60" />
                          </button>

                          {gradeDropdownOpen && (
                            <div className="absolute left-0 top-full z-[100] mt-1 max-h-52 w-full overflow-y-auto rounded-none! border border-[#012454]/20 bg-white py-1 shadow-2xl">
                              {availableGrades.map((g) => (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => {
                                    setGrade(g);
                                    setGradeDropdownOpen(false);
                                  }}
                                  className={`flex w-full items-center px-3 py-1.5 text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${grade === g ? "bg-[#07B79A]/15 font-bold" : ""
                                    }`}
                                >
                                  {g}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Category (Auto-filled if clicked, NOT required if not selected, editable manually) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <div className="mb-1.5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <i className="fa-solid fa-folder-tree text-[11px] text-[#07B79A]" />
                              <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                                Category / Section
                              </label>
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium">
                              (Optional)
                            </span>
                          </div>
                          <input
                            type="text"
                            placeholder="e.g. Cell Structure & Function"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={inputClass}
                          />
                        </div>

                        {/* Topic / Skill (Auto-filled if clicked, optional manually) */}
                        <div>
                          <div className="mb-1.5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <i className="fa-solid fa-lightbulb text-[11px] text-[#07B79A]" />
                              <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                                Specific Topic / Skill
                              </label>
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium">
                              (Optional)
                            </span>
                          </div>
                          <input
                            type="text"
                            placeholder="e.g. Organelles & Membrane Transport"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      {/* Notes / Special Learning Goals */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <i className="fa-solid fa-comment-dots text-[11px] text-[#07B79A]" />
                            <label className="text-xs font-semibold uppercase tracking-wider text-[#012454] font-[Oswald]!">
                              Learning Goals / Preferred Schedule
                            </label>
                          </div>
                          <span className="text-[10px] text-slate-400 font-medium">
                            (Optional)
                          </span>
                        </div>
                        <textarea
                          rows={2}
                          placeholder="Mention any specific exam boards (e.g. Edexcel, Cambridge, AP), target grades, or preferred tutoring timings..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      {/* Step 2 Actions */}
                      <div className="pt-4 flex items-center justify-between gap-3 border-t border-[#012454]/10">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="group relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-none! border border-[#012454]/30 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#012454] hover:border-[#012454] transition cursor-pointer"
                        >
                          <i className="fa-solid fa-arrow-left text-[10px]" />
                          <span>Back</span>
                        </button>

                        <button
                          type="submit"
                          disabled={loading}
                          className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-none! bg-[#012454] px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md cursor-pointer disabled:opacity-60"
                        >
                          <motion.span
                            variants={{
                              initial: { scaleX: 0, transformOrigin: "left" },
                              hover: { scaleX: 1, transformOrigin: "left" },
                            }}
                            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                            className="absolute inset-0 bg-[#07B79A]"
                          />
                          <span className="relative z-10 flex items-center gap-2">
                            {loading ? (
                              <>
                                <i className="fa-solid fa-spinner fa-spin text-xs" />
                                <span>Booking Assessment...</span>
                              </>
                            ) : (
                              <>
                                <i className="fa-solid fa-calendar-check text-xs text-[#07B79A] group-hover:text-white transition-colors" />
                                <span>Book Free Assessment & Trial</span>
                              </>
                            )}
                          </span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
};

export default AssessmentModal;
