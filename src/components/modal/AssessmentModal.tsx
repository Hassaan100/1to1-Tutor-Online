"use client";

import { useState, useEffect, useMemo } from "react";
import { countries as curriculumCountries } from "@/components/curriculum/countries";
import curriculumSubjectLevels from "@/data/curriculumSubjectLevels.json";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useCustomContext } from "@/context/context";
import { useSubmitEnrollmentMutation } from "@/store/api/apiSlice";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

/* =========================================================
   TYPES & COUNTRY DEFINITIONS
========================================================= */

type CountryOption = {
  name: string;
  code: string;
  flag: string;
};

// Top-level supported curriculum countries
const topLevelCountries: CountryOption[] = [
  { name: "United Kingdom", code: "+44", flag: "https://flagcdn.com/w80/gb.png" },
  { name: "United States", code: "+1", flag: "https://flagcdn.com/w80/us.png" },
  { name: "Canada", code: "+1", flag: "https://flagcdn.com/w80/ca.png" },
  { name: "United Arab Emirates", code: "+971", flag: "https://flagcdn.com/w80/ae.png" },
  { name: "Saudi Arabia", code: "+966", flag: "https://flagcdn.com/w80/sa.png" },
  { name: "Qatar", code: "+974", flag: "https://flagcdn.com/w80/qa.png" },
  { name: "Australia", code: "+61", flag: "https://flagcdn.com/w80/au.png" },
  { name: "New Zealand", code: "+64", flag: "https://flagcdn.com/w80/nz.png" },
  { name: "Ireland", code: "+353", flag: "https://flagcdn.com/w80/ie.png" },
];

const countryOptions: CountryOption[] = [
  // Core Curricula Countries
  { name: "United Kingdom", code: "+44", flag: "https://flagcdn.com/w80/gb.png" },
  { name: "United States", code: "+1", flag: "https://flagcdn.com/w80/us.png" },
  { name: "Canada", code: "+1", flag: "https://flagcdn.com/w80/ca.png" },
  { name: "United Arab Emirates", code: "+971", flag: "https://flagcdn.com/w80/ae.png" },
  { name: "Saudi Arabia", code: "+966", flag: "https://flagcdn.com/w80/sa.png" },
  { name: "Qatar", code: "+974", flag: "https://flagcdn.com/w80/qa.png" },
  { name: "Australia", code: "+61", flag: "https://flagcdn.com/w80/au.png" },
  { name: "New Zealand", code: "+64", flag: "https://flagcdn.com/w80/nz.png" },
  { name: "Ireland", code: "+353", flag: "https://flagcdn.com/w80/ie.png" },

  // Gulf / Middle East
  { name: "Bahrain", code: "+973", flag: "https://flagcdn.com/w80/bh.png" },
  { name: "Kuwait", code: "+965", flag: "https://flagcdn.com/w80/kw.png" },
  { name: "Oman", code: "+968", flag: "https://flagcdn.com/w80/om.png" },
  { name: "Egypt", code: "+20", flag: "https://flagcdn.com/w80/eg.png" },
  { name: "Jordan", code: "+962", flag: "https://flagcdn.com/w80/jo.png" },

  // South Asia & Asia Pacific
  { name: "Pakistan", code: "+92", flag: "https://flagcdn.com/w80/pk.png" },
  { name: "India", code: "+91", flag: "https://flagcdn.com/w80/in.png" },
  { name: "Bangladesh", code: "+880", flag: "https://flagcdn.com/w80/bd.png" },
  { name: "Malaysia", code: "+60", flag: "https://flagcdn.com/w80/my.png" },
  { name: "Singapore", code: "+65", flag: "https://flagcdn.com/w80/sg.png" },
  { name: "Hong Kong", code: "+852", flag: "https://flagcdn.com/w80/hk.png" },

  // Europe
  { name: "Germany", code: "+49", flag: "https://flagcdn.com/w80/de.png" },
  { name: "France", code: "+33", flag: "https://flagcdn.com/w80/fr.png" },
  { name: "Spain", code: "+34", flag: "https://flagcdn.com/w80/es.png" },
  { name: "Italy", code: "+39", flag: "https://flagcdn.com/w80/it.png" },
  { name: "Netherlands", code: "+31", flag: "https://flagcdn.com/w80/nl.png" },
  { name: "Switzerland", code: "+41", flag: "https://flagcdn.com/w80/ch.png" },
  { name: "Sweden", code: "+46", flag: "https://flagcdn.com/w80/se.png" },
  { name: "Norway", code: "+47", flag: "https://flagcdn.com/w80/no.png" },
  { name: "Denmark", code: "+45", flag: "https://flagcdn.com/w80/dk.png" },
  { name: "Turkey", code: "+90", flag: "https://flagcdn.com/w80/tr.png" },

  // Africa & Americas
  { name: "South Africa", code: "+27", flag: "https://flagcdn.com/w80/za.png" },
  { name: "Nigeria", code: "+234", flag: "https://flagcdn.com/w80/ng.png" },
  { name: "Kenya", code: "+254", flag: "https://flagcdn.com/w80/ke.png" },
  { name: "Brazil", code: "+55", flag: "https://flagcdn.com/w80/br.png" },
  { name: "Other", code: "+", flag: "https://flagcdn.com/w80/un.png" },
];

const availableSubjects = [
  "Biology",
  "Chemistry",
  "English",
  "General Science",
  "Mathematics",
  "Physics",
];

const availablePricingPlans = [
  "Starter Plan (1 class / week)",
  "Progress Plan (2 classes / week)",
  "Accelerate Plan (3 classes / week)",
  "Intensive Plan (5 classes / week)",
];

const phonePatterns: Record<
  string,
  {
    maxLength: number;
    placeholder: string;
  }
> = {
  "+44": { maxLength: 11, placeholder: "7123 456789" },
  "+1": { maxLength: 10, placeholder: "202 555 0123" },
  "+353": { maxLength: 10, placeholder: "85 123 4567" },
  "+971": { maxLength: 9, placeholder: "50 123 4567" },
  "+966": { maxLength: 9, placeholder: "50 123 4567" },
  "+64": { maxLength: 9, placeholder: "21 123 4567" },
  "+61": { maxLength: 9, placeholder: "412 345 678" },
  "+974": { maxLength: 9, placeholder: "3312 3456" },
  "+973": { maxLength: 9, placeholder: "3612 3456" },
  "+965": { maxLength: 9, placeholder: "9123 4567" },
  "+968": { maxLength: 9, placeholder: "9123 4567" },
  "+92": { maxLength: 11, placeholder: "300 1234567" },
  "+91": { maxLength: 11, placeholder: "98765 43210" },
  "+880": { maxLength: 11, placeholder: "1712 345678" },
  "+60": { maxLength: 11, placeholder: "12 345 6789" },
  "+65": { maxLength: 9, placeholder: "8123 4567" },
  "+27": { maxLength: 10, placeholder: "71 234 5678" },
  "+234": { maxLength: 11, placeholder: "803 123 4567" },
  "+20": { maxLength: 11, placeholder: "10 1234 5678" },
  "+49": { maxLength: 12, placeholder: "151 1234567" },
  "+33": { maxLength: 10, placeholder: "6 12 34 56 78" },
};

/* Sharp Corners Clean Input Class with generous padding */
const inputClass =
  "w-full rounded-none! border border-[#012454]/20 bg-white px-4 py-2.5! text-[15px]! text-[#012454] outline-none transition-all duration-200 placeholder:text-slate-400! placeholder:text-[15px]! hover:border-[#07B79A] focus:border-[#07B79A] focus:ring-1 focus:ring-[#07B79A] font-['Inter',sans-serif]!";

/* =========================================================
   MAIN COMPONENT
========================================================= */

const AssessmentModal = () => {
  const { isAssessmentModalOpen, closeAssessmentModal, assessmentData } =
    useCustomContext();

  const [submitEnrollment] = useSubmitEnrollmentMutation();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form values
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role] = useState("Student");

  // Learning values (Pre-filled from context)
  const [country, setCountry] = useState("United States");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [pricingPlan, setPricingPlan] = useState("");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");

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
  const [pricingPlanDropdownOpen, setPricingPlanDropdownOpen] = useState(false);

  // Search filter states
  const [phoneSearch, setPhoneSearch] = useState("");
  const [countrySearch, setCountrySearch] = useState("");

  const filteredPhoneCountries = countryOptions.filter(
    (c) =>
      c.name.toLowerCase().includes(phoneSearch.toLowerCase()) ||
      c.code.includes(phoneSearch)
  );

  const filteredCountries = topLevelCountries.filter((c) =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  // Active curriculum country matching the currently selected country
  const activeCurriculumCountry = useMemo(() => {
    if (!country) return undefined;
    const clean = country.toLowerCase().trim();
    return curriculumCountries.find(
      (c) =>
        c.name.toLowerCase() === clean ||
        c.code.toLowerCase() === clean ||
        c.name.toLowerCase().includes(clean) ||
        clean.includes(c.name.toLowerCase())
    );
  }, [country]);

  // Subject slug helper
  const subjectSlug = useMemo(() => {
    if (!subject) return "";
    const clean = subject.toLowerCase().trim();
    const aliasMap: Record<string, string> = {
      math: "mathematics",
      maths: "mathematics",
      science: "general-science",
      "general science": "general-science",
      "computer science": "computer-science",
      "islamic studies & quran": "islamic-studies",
    };
    return aliasMap[clean] || clean.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }, [subject]);

  // Dynamic levels matching this country's exact curriculum for the SELECTED subject
  const dynamicLevels = useMemo(() => {
    // If no subject selected yet, no levels to display
    if (!subject) return [];

    const countryCode = activeCurriculumCountry?.code?.toLowerCase();
    if (countryCode && (curriculumSubjectLevels as any)[countryCode]) {
      const countrySubjects = (curriculumSubjectLevels as any)[countryCode];
      if (countrySubjects[subjectSlug] && Array.isArray(countrySubjects[subjectSlug]) && countrySubjects[subjectSlug].length > 0) {
        return countrySubjects[subjectSlug] as string[];
      }
    }

    // If this country and subject do not have curriculum levels defined, return empty
    return [];
  }, [activeCurriculumCountry, subject, subjectSlug]);

  // Dynamic Label for Grade / Class Level field based on country's education pattern
  const levelFieldLabel = useMemo(() => {
    const system = activeCurriculumCountry?.systemLabel?.trim();
    if (!system) return "Grade / Class Level";
    if (system.toLowerCase() === "year") return "Year Level";
    if (system.toLowerCase() === "grade") return "Grade Level";
    if (system.toLowerCase() === "class") return "Class Level";
    if (system.toLowerCase().includes("class") && system.toLowerCase().includes("year")) {
      return "Class / Year Level";
    }
    return `${system} Level`;
  }, [activeCurriculumCountry]);

  // Synchronize grade when country or subject changes
  useEffect(() => {
    if (!subject) {
      setGrade("");
      return;
    }

    // If no levels are supported yet for this subject in the selected country
    if (dynamicLevels.length === 0) {
      setGrade("Not any levels supported yet");
      return;
    }

    if (dynamicLevels.includes(grade)) return;

    if (assessmentData?.grade && dynamicLevels.includes(assessmentData.grade)) {
      setGrade(assessmentData.grade);
      return;
    }

    const matchNumber = grade.match(/\b([0-9]+)\b/);
    if (matchNumber) {
      const num = matchNumber[1];
      const matched = dynamicLevels.find((lvl) => {
        const lvlMatch = lvl.match(/\b([0-9]+)\b/);
        return lvlMatch && lvlMatch[1] === num;
      });
      if (matched) {
        setGrade(matched);
        return;
      }
    }

    if (dynamicLevels.length > 0) {
      setGrade(dynamicLevels[0] || "");
    } else {
      setGrade("Not any levels supported yet");
    }
  }, [country, subject, dynamicLevels, assessmentData?.grade]);

  const selectedCountryObj =
    topLevelCountries.find((c) => c.name.toLowerCase() === country.toLowerCase()) ||
    topLevelCountries[0];

  // Sync pre-filled values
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
      } else {
        setSubject("");
      }
      if (assessmentData?.grade) {
        setGrade(assessmentData.grade);
      } else {
        setGrade("");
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
      if (assessmentData?.pricingPlan) {
        setPricingPlan(assessmentData.pricingPlan);
      } else {
        setPricingPlan("");
      }
    }
  }, [isAssessmentModalOpen, assessmentData]);

  // Reset form when modal closes completely
  const handleModalClose = () => {
    closeAssessmentModal();
    setTimeout(() => {
      setSubmitted(false);
      setPhoneCountryOpen(false);
      setCountryDropdownOpen(false);
      setSubjectDropdownOpen(false);
      setGradeDropdownOpen(false);
      setPricingPlanDropdownOpen(false);
      setPhoneSearch("");
      setCountrySearch("");
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim()) {
      toast.error("Please enter your first and last name.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!phone.trim()) {
      toast.error("Please enter your phone number.");
      return;
    }

    if (phone.trim().length < 6) {
      toast.error("Please enter a valid phone number (at least 6 digits).");
      return;
    }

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
        pricingPlan: pricingPlan.trim() || "Not specified / General Free Trial",
        category: category.trim() || "General Curriculum",
        topic: topic.trim() || "Full Subject Assessment & Trial",
        breakdown:
          topic.trim() || category.trim()
            ? `topic: ${topic.trim()} [${category.trim()}]`
            : "Complimentary 1-to-1 Trial & Assessment",
        notes: notes.trim(),
      };

      const result = await submitEnrollment(payload).unwrap();

      if (!result.success) {
        toast.error(
          result.message || "Could not submit your request. Please try again."
        );
        return;
      }

      setSubmitted(true);
      toast.success("Free Assessment booked successfully!");
    } catch (error: any) {
      console.error("Assessment submission error:", error);
      toast.error(error?.data?.message || error?.message || "Failed to connect to server. Please try again.");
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
          <DialogContent className="max-w-2xl! lg:max-w-3xl! w-[95vw] p-0 border border-[#012454]/15 bg-white shadow-[0_25px_70px_rgba(1,36,84,0.22)] rounded-none! overflow-hidden">
            {/* Top Accent Gradient Bar */}
            <div className="relative h-1.5 w-full overflow-hidden bg-gradient-to-r from-[#012454] via-[#07B79A] to-[#012454]">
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
                SUCCESS SCREEN
            ========================================================= */}
            {submitted ? (
              <div className="p-8 sm:p-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-none! bg-[#07B79A] text-white shadow-lg">
                  <i className="fa-solid fa-check text-2xl" />
                </div>

                <span className="mt-4 inline-block rounded-none! bg-[#07B79A]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#012454]">
                  Booking Confirmed
                </span>

                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#012454] font-['DM Sans',sans-serif]!">
                  Thank You, {firstName}!
                </h3>

                <p className="mt-2 text-sm text-[#012454]/80 max-w-md mx-auto leading-relaxed">
                  Your complimentary 1-to-1 learning assessment for{" "}
                  <strong className="text-[#07B79A]">
                    {grade} {subject} ({country})
                  </strong>{" "}
                  has been received. Our coordinator will contact you via WhatsApp / Email within 24 hours.
                </p>

                {/* Booking summary */}
                <div className="mt-6 rounded-none! border border-[#012454]/15 bg-[#F4F7FC] p-4 text-left max-w-md mx-auto text-xs sm:text-sm space-y-1.5">
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Target Subject:</span>
                    <strong className="text-[#012454]">{subject}</strong>
                  </div>
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Grade / Level:</span>
                    <strong className="text-[#012454]">{grade}</strong>
                  </div>
                  {pricingPlan && (
                    <div className="flex justify-between text-[#012454]/70">
                      <span>Pricing Plan:</span>
                      <strong className="text-[#07B79A] truncate max-w-[200px]">{pricingPlan}</strong>
                    </div>
                  )}
                  {category && (
                    <div className="flex justify-between text-[#012454]/70">
                      <span>Category:</span>
                      <strong className="text-[#012454] truncate max-w-[200px]">{category}</strong>
                    </div>
                  )}
                  {topic && (
                    <div className="flex justify-between text-[#012454]/70">
                      <span>Topic / topic:</span>
                      <strong className="text-[#07B79A] truncate max-w-[200px]">{topic}</strong>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-center">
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
                  CLEAN SINGLE-PAGE FORM (NATURAL HEIGHT & SPACING)
              ========================================================= */
              <div className="max-h-[92vh] overflow-y-auto [scrollbar-color:#07B79A_#f1f5f9] [scrollbar-width:thin]">
                {/* Header Card */}
                <div className="border-b border-[#012454]/10 bg-gradient-to-r from-[#F4F7FC] via-white to-[#F0FAF8] px-6 py-4 sm:px-8 text-center">
                  <DialogHeader className="flex flex-col justify-center items-center">
                    <DialogTitle className="text-2xl! sm:text-3xl! font-bold text-[#012454] font-['DM Sans',sans-serif]! tracking-tight">
                      Book a Free Assessment & Trial
                    </DialogTitle>
                    <DialogDescription className="mt-1 text-xs sm:text-sm text-[#012454]/75">
                      Enter student contact info and learning preferences for your free trial session.
                    </DialogDescription>
                  </DialogHeader>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 sm:p-9 space-y-5 sm:space-y-6">
                  {/* Row 1: Name Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <i className="fa-solid fa-user text-[11px] text-[#07B79A]" />
                        <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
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
                      <div className="mb-2 flex items-center gap-2">
                        <i className="fa-solid fa-user text-[11px] text-[#07B79A]" />
                        <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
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

                  {/* Row 2: Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <i className="fa-solid fa-envelope text-[11px] text-[#07B79A]" />
                        <label className="text-sm! font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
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
                      <div className="mb-2 flex items-center gap-2">
                        <i className="fa-solid fa-phone text-[11px] text-[#07B79A]" />
                        <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                          Phone / WhatsApp <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="flex gap-2.5">
                        {/* Flag Country Dropdown */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setPhoneCountryOpen(!phoneCountryOpen);
                              setCountryDropdownOpen(false);
                              setSubjectDropdownOpen(false);
                              setGradeDropdownOpen(false);
                              setPricingPlanDropdownOpen(false);
                            }}
                            className="flex h-[46px] w-[100px] shrink-0 items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3 text-xs font-bold text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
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
                            <div className="absolute left-0 top-full z-[100] mt-1 w-72 sm:w-80 min-w-[290px] max-h-64 overflow-hidden rounded-none! border border-[#012454]/20 bg-white shadow-2xl flex flex-col">
                              {/* Search Input */}
                              <div className="sticky top-0 z-10 bg-white p-2 border-b border-[#012454]/10">
                                <div className="relative">
                                  <i className="fa-solid fa-magnifying-glass absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400" />
                                  <input
                                    type="text"
                                    placeholder="Search country or code..."
                                    value={phoneSearch}
                                    onChange={(e) => setPhoneSearch(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-full pl-7 pr-2 py-1.5 text-xs border border-slate-200 outline-none focus:border-[#07B79A]"
                                  />
                                </div>
                              </div>
                              <div className="overflow-y-auto max-h-52">
                                {filteredPhoneCountries.length === 0 ? (
                                  <p className="px-3.5 py-3 text-xs text-slate-400 text-center">No countries found</p>
                                ) : (
                                  filteredPhoneCountries.map((c) => (
                                    <button
                                      key={`${c.name}-${c.code}`}
                                      type="button"
                                      onClick={() => {
                                        setSelectedPhoneCountry(c);
                                        setPhoneCountryOpen(false);
                                      }}
                                      className={`flex w-full items-center justify-between gap-5 px-3.5 py-2 text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${selectedPhoneCountry.name === c.name
                                        ? "bg-[#07B79A]/15 font-bold"
                                        : ""
                                        }`}
                                    >
                                      <div className="flex items-center gap-3 min-w-0">
                                        <img
                                          src={c.flag}
                                          alt={c.name}
                                          className="h-3.5 w-5 shrink-0 rounded-none! object-cover"
                                        />
                                        <span className="whitespace-nowrap font-medium text-[#012454]">{c.name}</span>
                                      </div>
                                      <span className="font-bold text-[#07B79A] shrink-0 pl-3">{c.code}</span>
                                    </button>
                                  ))
                                )}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Phone Input */}
                        <input
                          type="tel"
                          placeholder={
                            phonePatterns[selectedPhoneCountry.code]?.placeholder ||
                            "123456789"
                          }
                          value={phone}
                          maxLength={
                            phonePatterns[selectedPhoneCountry.code]?.maxLength || 15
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

                  {/* Row 3: Country & Subject (2 Columns) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Country */}
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <i className="fa-solid fa-globe text-[11px] text-[#07B79A]" />
                        <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                          Country <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setCountryDropdownOpen(!countryDropdownOpen);
                            setPhoneCountryOpen(false);
                            setSubjectDropdownOpen(false);
                            setGradeDropdownOpen(false);
                            setPricingPlanDropdownOpen(false);
                          }}
                          className="flex h-[46px] w-full items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3.5 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {selectedCountryObj?.flag && (
                              <img
                                src={selectedCountryObj.flag}
                                alt={country}
                                className="h-3.5 w-5 shrink-0 rounded-none! object-cover"
                              />
                            )}
                            <span className="font-medium truncate">{country}</span>
                          </div>
                          <i className="fa-solid fa-chevron-down text-xs text-[#012454]/60 ml-2 shrink-0" />
                        </button>

                        {countryDropdownOpen && (
                          <div className="absolute left-0 top-full z-[100] mt-1 max-h-64 w-full overflow-hidden rounded-none! border border-[#012454]/20 bg-white shadow-2xl flex flex-col">
                            {/* Search Input */}
                            <div className="sticky top-0 z-10 bg-white p-2 border-b border-[#012454]/10">
                              <div className="relative">
                                <i className="fa-solid fa-magnifying-glass absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400" />
                                <input
                                  type="text"
                                  placeholder="Search country..."
                                  value={countrySearch}
                                  onChange={(e) => setCountrySearch(e.target.value)}
                                  onClick={(e) => e.stopPropagation()}
                                  className="w-full pl-7 pr-2 py-1.5 text-xs border border-slate-200 outline-none focus:border-[#07B79A]"
                                />
                              </div>
                            </div>
                            <div className="overflow-y-auto max-h-52">
                              {filteredCountries.length === 0 ? (
                                <p className="px-3.5 py-3 text-xs text-slate-400 text-center">No countries found</p>
                              ) : (
                                filteredCountries.map((c) => (
                                  <button
                                    key={c.name}
                                    type="button"
                                    onClick={() => {
                                      setCountry(c.name);
                                      // NOTE: Do not overwrite selectedPhoneCountry, user can freely pick a different phone number!
                                      setCountryDropdownOpen(false);
                                    }}
                                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${country.toLowerCase() === c.name.toLowerCase() ? "bg-[#07B79A]/15 font-bold" : ""
                                      }`}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <img
                                        src={c.flag}
                                        alt={c.name}
                                        className="h-3.5 w-5 shrink-0 rounded-none! object-cover"
                                      />
                                      <span className="truncate">{c.name}</span>
                                    </div>
                                    {country.toLowerCase() === c.name.toLowerCase() && (
                                      <i className="fa-solid fa-check text-[10px] text-[#07B79A] ml-2 shrink-0" />
                                    )}
                                  </button>
                                ))
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <i className="fa-solid fa-book-open text-[11px] text-[#07B79A]" />
                        <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                          Subject <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setSubjectDropdownOpen(!subjectDropdownOpen);
                            setPhoneCountryOpen(false);
                            setCountryDropdownOpen(false);
                            setGradeDropdownOpen(false);
                            setPricingPlanDropdownOpen(false);
                          }}
                          className="flex h-[46px] w-full items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3.5 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
                        >
                          <span className={`truncate ${!subject ? "text-slate-400 font-normal" : "font-medium"}`}>{subject || "Select Subject"}</span>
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

                  {/* Row 4: Grade / Class Level & Pricing Plan (2 Columns) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Grade */}
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <i className="fa-solid fa-graduation-cap text-[11px] text-[#07B79A]" />
                        <label className="text-[14px]! font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                          {levelFieldLabel} <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            if (!subject) {
                              toast.info("Please select a subject first.");
                              setSubjectDropdownOpen(true);
                              return;
                            }
                            if (dynamicLevels.length === 0) {
                              toast.info(`Curriculum levels for ${subject} in ${country} are not supported yet.`);
                              return;
                            }
                            setGradeDropdownOpen(!gradeDropdownOpen);
                            setPhoneCountryOpen(false);
                            setCountryDropdownOpen(false);
                            setSubjectDropdownOpen(false);
                            setPricingPlanDropdownOpen(false);
                          }}
                          className={`flex h-[46px] w-full items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3.5 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer ${
                            !subject || dynamicLevels.length === 0 ? "bg-slate-50" : ""
                          }`}
                        >
                          <span
                            className={`truncate ${
                              !subject
                                ? "text-slate-400 font-normal"
                                : dynamicLevels.length === 0
                                ? "text-amber-700 font-medium"
                                : !grade
                                ? "text-slate-400 font-normal"
                                : "font-medium"
                            }`}
                          >
                            {!subject
                              ? "Select Subject First"
                              : dynamicLevels.length === 0
                              ? "Not any levels supported yet"
                              : grade || `Select ${levelFieldLabel}`}
                          </span>
                          <i className="fa-solid fa-chevron-down text-xs text-[#012454]/60" />
                        </button>

                        {gradeDropdownOpen && (
                          <div className="absolute left-0 top-full z-[100] mt-1 max-h-52 w-full overflow-y-auto rounded-none! border border-[#012454]/20 bg-white py-1 shadow-2xl">
                            {dynamicLevels.length > 0 ? (
                              dynamicLevels.map((g) => (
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
                              ))
                            ) : (
                              <div className="p-3 text-center text-xs text-amber-700 bg-amber-50">
                                <p className="font-semibold mb-0.5">Not any levels supported yet</p>
                                <p className="text-[11px] text-slate-500">
                                  Curriculum levels for {subject} in {country} are not available yet.
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Pricing Plan */}
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <i className="fa-solid fa-tags text-[11px] text-[#07B79A]" />
                          <label className="text-[14px]! font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                            Pricing Plan
                          </label>
                        </div>

                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setPricingPlanDropdownOpen(!pricingPlanDropdownOpen);
                            setPhoneCountryOpen(false);
                            setCountryDropdownOpen(false);
                            setSubjectDropdownOpen(false);
                            setGradeDropdownOpen(false);
                          }}
                          className="flex h-[46px] w-full items-center justify-between rounded-none! border border-[#012454]/20 bg-white px-3.5 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer"
                        >
                          <span className={`font-medium truncate ${pricingPlan ? "text-[#012454]" : "text-slate-400"}`}>
                            {pricingPlan || "Select a Pricing Plan"}
                          </span>
                          <i className="fa-solid fa-chevron-down text-xs text-[#012454]/60" />
                        </button>

                        {pricingPlanDropdownOpen && (
                          <div className="absolute left-0 top-full z-[100] mt-1 max-h-56 w-full overflow-y-auto rounded-none! border border-[#012454]/20 bg-white py-1 shadow-2xl">
                            {(pricingPlan && !availablePricingPlans.includes(pricingPlan)
                              ? [pricingPlan, ...availablePricingPlans]
                              : availablePricingPlans
                            ).map((planOption) => (
                              <button
                                key={planOption}
                                type="button"
                                onClick={() => {
                                  setPricingPlan(planOption);
                                  setPricingPlanDropdownOpen(false);
                                }}
                                className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${pricingPlan === planOption ? "bg-[#07B79A]/15 font-bold text-[#07B79A]" : ""
                                  }`}
                              >
                                <span className="truncate">{planOption}</span>
                                {pricingPlan === planOption && (
                                  <i className="fa-solid fa-check text-[10px] text-[#07B79A] ml-2 shrink-0" />
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row 5: Category & Topic */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <i className="fa-solid fa-folder-tree text-[11px] text-[#07B79A]" />
                          <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                            Category / Section
                          </label>
                        </div>

                      </div>
                      <input
                        type="text"
                        placeholder="e.g. Cell Structure & Function"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <i className="fa-solid fa-lightbulb text-[11px] text-[#07B79A]" />
                          <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                            Specific Topic / topic
                          </label>
                        </div>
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

                  {/* Row 6: Learning Goals / Preferred Timings */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <i className="fa-solid fa-comment-dots text-[11px] text-[#07B79A]" />
                        <label className="text-sm font-semibold uppercase tracking-wider text-[#012454] font-[DM Sans]!">
                          Learning Goals / Preferred Timings
                        </label>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">
                        (Optional)
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Mention specific exam boards (e.g. Edexcel, Cambridge, AP), target grades, or preferred tutoring timings..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#012454]/10">
                    <div className="flex items-center gap-2 text-xs text-[#012454]/70">
                      <i className="fa-solid fa-lock text-[#07B79A]" />
                      <span>Your personal information is safe and securely encrypted.</span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-secondary w-full sm:w-auto cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <div className="flex items-center gap-2">
                          <i className="fa-solid fa-circle-notch fa-spin text-sm" />
                          <span>Booking Assessment...</span>
                        </div>
                      ) : (
                        <>
                          <span>Book Free Assessment & Trial</span>
                          <i className="fa-solid fa-arrow-right" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
};

export default AssessmentModal;
