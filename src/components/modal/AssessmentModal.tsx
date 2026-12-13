"use client";

import { FaCheck, FaChevronRight, FaUser, FaEnvelope, FaPhone, FaChevronDown, FaMagnifyingGlass, FaGlobe, FaBookOpen, FaGraduationCap, FaTags, FaFolderTree, FaLightbulb, FaCommentDots, FaLock, FaCircleNotch, FaArrowRight } from "react-icons/fa6";
import { useState, useEffect, useMemo } from "react";
import { countries as curriculumCountries } from "@/components/curriculum/countries";
import curriculumSubjectLevels from "@/data/curriculumSubjectLevels.json";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useCustomContext } from "@/context/context";
import { useSubmitEnrollmentMutation } from "@/store/api/apiSlice";
import { getCountryPricing, type CountryPricing, type PricingPlan } from "@/data/pricing";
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
  { name: "United Kingdom", code: "+44", flag: "/images/flags/gb.svg" },
  { name: "United States", code: "+1", flag: "/images/flags/us.svg" },
  { name: "Canada", code: "+1", flag: "/images/flags/ca.svg" },
  { name: "United Arab Emirates", code: "+971", flag: "/images/flags/ae.svg" },
  { name: "Saudi Arabia", code: "+966", flag: "/images/flags/sa.svg" },
  { name: "Qatar", code: "+974", flag: "/images/flags/qa.svg" },
  { name: "Australia", code: "+61", flag: "/images/flags/au.svg" },
  { name: "New Zealand", code: "+64", flag: "/images/flags/nz.svg" },
  { name: "Ireland", code: "+353", flag: "/images/flags/ie.svg" },
];

// Phone-code options: only the countries we offer
const countryOptions: CountryOption[] = topLevelCountries;

const availableSubjects = [
  "Biology",
  "Chemistry",
  "English",
  "General Science",
  "Mathematics",
  "Physics",
];

/* Pricing plan labels, e.g. "Starter Plan (1 class / week)" and "£30/month" */
const planLabel = (plan: PricingPlan) =>
  `${plan.name} Plan (${plan.classesPerWeek} ${plan.classesPerWeek === 1 ? "class" : "classes"} / week)`;
const planPrice = (pricing: CountryPricing, plan: PricingPlan) =>
  `${pricing.currencyPrefix}${plan.pricePerWeek}/month`;
const planValue = (pricing: CountryPricing, plan: PricingPlan) =>
  `${planLabel(plan)} - ${planPrice(pricing, plan)}`;
/** Which plan a saved/prefilled value refers to (e.g. "Starter Plan (...)"), if any */
const findPlanId = (value: string) =>
  ["starter", "progress", "accelerate", "intensive"].find((id) =>
    value.trim().toLowerCase().startsWith(id + " plan")
  );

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

/* =========================================================
   SHARED FORM STYLES (every field, label and menu matches)
========================================================= */
const FIELD_FONT = "font-['Inter',sans-serif]!";
const fieldBase = `h-12! w-full rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-4! text-[15px]! leading-normal! text-[#012454]! ${FIELD_FONT} outline-none transition-all duration-200 hover:border-[#07B79A] focus:border-[#07B79A] focus:ring-1 focus:ring-[#07B79A]`;
const inputClass = `${fieldBase} placeholder:text-slate-400! placeholder:text-[15px]!`;
const textareaClass = `${inputClass.replace("h-12!", "h-auto!")} py-3! resize-none`;
const selectButtonClass = `${fieldBase} flex items-center justify-between gap-2! text-left cursor-pointer`;
const labelRowClass = "mb-2! flex min-h-5 items-center gap-2!";
const labelClass = "text-[13px]! leading-5! font-semibold uppercase! tracking-wider text-[#012454] font-['DM_Sans',sans-serif]!";
const menuClass = "absolute left-0 top-full z-[100] mt-1! w-full rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! shadow-2xl";
const searchInputClass = `h-9! w-full pl-8! pr-3! text-sm! ${FIELD_FONT} [border:1px_solid_#dee2e6]! outline-none focus:[border-color:#07B79A]!`;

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
        flag: "/images/flags/us.svg",
      }
    );
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [subjectDropdownOpen, setSubjectDropdownOpen] = useState(false);
  const [gradeDropdownOpen, setGradeDropdownOpen] = useState(false);
  const [pricingPlanDropdownOpen, setPricingPlanDropdownOpen] = useState(false);

  // Plan prices follow the selected country
  const countryPricing = useMemo(() => getCountryPricing(country), [country]);
  const selectedPlan = countryPricing.plans.find((p) => p.id === findPlanId(pricingPlan));
  // The plan text shown and submitted always carries the selected country's price
  const pricingPlanValue = selectedPlan ? planValue(countryPricing, selectedPlan) : pricingPlan;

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
        pricingPlan: pricingPlanValue.trim() || "Not specified / General Free Trial",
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
          <DialogContent className="max-w-2xl! lg:max-w-3xl! w-[95vw] p-0! [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-white! shadow-[0_25px_70px_rgba(1,36,84,0.22)] rounded-none! overflow-hidden!">
            {/* Top Accent Gradient Bar */}
            <div className="relative h-1.5 w-full overflow-hidden! bg-gradient-to-r from-[#012454] via-[#07B79A] to-[#012454]">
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
              <div className="p-8 sm:p-12 text-center!">
                <div className="mx-auto! flex h-16 w-16 items-center justify-center rounded-none! bg-[#07B79A] text-white! [box-shadow:0_1rem_3rem_rgba(0,0,0,.175)]!">
                  <FaCheck className="text-2xl align-[-0.125em]!" aria-hidden="true" />
                </div>

                <span className="mt-6! inline-block rounded-none! bg-[#07B79A]/15 px-4! py-1! text-xs font-bold uppercase! tracking-wider text-[#012454]">
                  Booking Confirmed
                </span>

                <h3 className="mt-2! text-2xl sm:text-3xl font-bold text-[#012454] font-['DM Sans',sans-serif]!">
                  Thank You, {firstName}!
                </h3>

                <p className="mt-2! text-sm text-[#012454]/80 max-w-md mx-auto! leading-relaxed">
                  Your complimentary 1-to-1 learning assessment for{" "}
                  <strong className="text-[#07B79A]">
                    {grade} {subject} ({country})
                  </strong>{" "}
                  has been received. Our coordinator will contact you via WhatsApp / Email within 24 hours.
                </p>

                {/* Booking summary */}
                <div className="mt-6 rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-[#F4F7FC] p-6! text-left max-w-md mx-auto! text-xs sm:text-sm space-y-1.5">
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
                      <strong className="text-[#07B79A] truncate max-w-[200px]">{pricingPlanValue}</strong>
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
                    className="group relative inline-flex items-center justify-center gap-2! overflow-hidden! rounded-none! bg-[#012454] px-8 py-2.5 text-xs font-bold uppercase! tracking-wider text-white! shadow-md cursor-pointer"
                  >
                    <motion.span
                      variants={{
                        initial: { scaleX: 0, transformOrigin: "left" },
                        hover: { scaleX: 1, transformOrigin: "left" },
                      }}
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute inset-0 bg-[#07B79A]"
                    />
                    <span className="relative z-10 flex items-center gap-2!">
                      <span>Done</span>
                      <FaChevronRight className="text-[10px] align-[-0.125em]!" aria-hidden="true" />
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
                <div className="border-b border-[#012454]/10 bg-gradient-to-r from-[#F4F7FC] via-white to-[#F0FAF8] px-6 py-6! sm:px-8 text-center!">
                  <DialogHeader className="flex flex-col justify-center items-center">
                    <DialogTitle className="text-center! px-8! sm:px-10! text-[22px]! leading-tight! sm:text-3xl! font-bold text-[#012454] font-['DM_Sans',sans-serif]! tracking-tight">
                      Book a Free Assessment & Trial
                    </DialogTitle>
                    <DialogDescription className="text-center! mt-2! text-sm! leading-normal! text-[#012454]/75">
                      Enter student contact info and learning preferences for your free trial session.
                    </DialogDescription>
                  </DialogHeader>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 sm:p-9 space-y-5 sm:space-y-6">
                  {/* Row 1: Name Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    <div>
                      <div className={labelRowClass}>
                        <FaUser className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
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
                      <div className={labelRowClass}>
                        <FaUser className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    <div>
                      <div className={labelRowClass}>
                        <FaEnvelope className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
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
                      <div className={labelRowClass}>
                        <FaPhone className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
                          Phone / WhatsApp <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="flex gap-2.5!">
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
                            className={`${selectButtonClass} w-[108px]! shrink-0 px-3! font-semibold`}
                          >
                            <img
                              src={selectedPhoneCountry.flag}
                              alt={selectedPhoneCountry.name}
                              className="h-3.5! w-5! rounded-none! object-cover"
                            />
                            <span>{selectedPhoneCountry.code}</span>
                            <FaChevronDown className="text-[10px] text-[#012454]/60 shrink-0 align-[-0.125em]!" aria-hidden="true" />
                          </button>

                          {phoneCountryOpen && (
                            <div className={`${menuClass} w-72! sm:w-80! max-h-72 overflow-hidden! flex flex-col`}>
                              {/* Search Input */}
                              <div className="sticky top-0! z-10 bg-white! p-2! border-b border-[#012454]/10">
                                <div className="relative">
                                  <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 align-[-0.125em]!" aria-hidden="true" />
                                  <input
                                    type="text"
                                    placeholder="Search country or code..."
                                    value={phoneSearch}
                                    onChange={(e) => setPhoneSearch(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    className={searchInputClass}
                                  />
                                </div>
                              </div>
                              <div className="overflow-y-auto max-h-60">
                                {filteredPhoneCountries.length === 0 ? (
                                  <p className="px-4! py-4! text-sm! text-slate-400 text-center!">No countries found</p>
                                ) : (
                                  filteredPhoneCountries.map((c) => (
                                    <button
                                      key={`${c.name}-${c.code}`}
                                      type="button"
                                      onClick={() => {
                                        setSelectedPhoneCountry(c);
                                        setPhoneCountryOpen(false);
                                      }}
                                      className={`flex w-full items-center justify-between gap-6! px-4! py-2.5! text-left text-sm! leading-snug! font-['Inter',sans-serif]! font-medium text-[#012454]! hover:bg-[#07B79A]/10 cursor-pointer ${selectedPhoneCountry.name === c.name
                                        ? "bg-[#07B79A]/15 font-semibold!"
                                        : ""
                                        }`}
                                    >
                                      <div className="flex items-center gap-4! min-w-0">
                                        <img
                                          src={c.flag}
                                          alt={c.name}
                                          className="h-3.5! w-5! shrink-0 rounded-none! object-cover"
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
                          className={`${inputClass} min-w-0 flex-1`}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Country & Subject (2 Columns) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    {/* Country */}
                    <div>
                      <div className={labelRowClass}>
                        <FaGlobe className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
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
                          className={selectButtonClass}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {selectedCountryObj?.flag && (
                              <img
                                src={selectedCountryObj.flag}
                                alt={country}
                                className="h-3.5! w-5! shrink-0 rounded-none! object-cover"
                              />
                            )}
                            <span className="font-medium truncate">{country}</span>
                          </div>
                          <FaChevronDown className="text-xs text-[#012454]/60 ml-2 shrink-0 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {countryDropdownOpen && (
                          <div className={`${menuClass} max-h-72 overflow-hidden! flex flex-col`}>
                            {/* Search Input */}
                            <div className="sticky top-0! z-10 bg-white! p-2! border-b border-[#012454]/10">
                              <div className="relative">
                                <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 align-[-0.125em]!" aria-hidden="true" />
                                <input
                                  type="text"
                                  placeholder="Search country..."
                                  value={countrySearch}
                                  onChange={(e) => setCountrySearch(e.target.value)}
                                  onClick={(e) => e.stopPropagation()}
                                  className={searchInputClass}
                                />
                              </div>
                            </div>
                            <div className="overflow-y-auto max-h-60">
                              {filteredCountries.length === 0 ? (
                                <p className="px-4! py-4! text-sm! text-slate-400 text-center!">No countries found</p>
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
                                    className={`flex w-full items-center justify-between px-4! py-2.5! text-left text-sm! leading-snug! font-['Inter',sans-serif]! font-medium text-[#012454]! hover:bg-[#07B79A]/10 cursor-pointer ${country.toLowerCase() === c.name.toLowerCase() ? "bg-[#07B79A]/15 font-semibold!" : ""
                                      }`}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <img
                                        src={c.flag}
                                        alt={c.name}
                                        className="h-3.5! w-5! shrink-0 rounded-none! object-cover"
                                      />
                                      <span className="truncate">{c.name}</span>
                                    </div>
                                    {country.toLowerCase() === c.name.toLowerCase() && (
                                      <FaCheck className="text-[10px] text-[#07B79A] ml-2 shrink-0 align-[-0.125em]!" aria-hidden="true" />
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
                      <div className={labelRowClass}>
                        <FaBookOpen className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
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
                          className={selectButtonClass}
                        >
                          <span className={`truncate ${!subject ? "text-slate-400 font-normal" : "font-medium"}`}>{subject || "Select Subject"}</span>
                          <FaChevronDown className="text-xs text-[#012454]/60 shrink-0 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {subjectDropdownOpen && (
                          <div className={`${menuClass} max-h-60 overflow-y-auto py-1!`}>
                            {availableSubjects.map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => {
                                  setSubject(s);
                                  setSubjectDropdownOpen(false);
                                }}
                                className={`flex w-full items-center px-4! py-2.5! text-left text-sm! leading-snug! font-['Inter',sans-serif]! font-medium text-[#012454]! hover:bg-[#07B79A]/10 cursor-pointer ${subject === s ? "bg-[#07B79A]/15 font-semibold!" : ""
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    {/* Grade */}
                    <div>
                      <div className={labelRowClass}>
                        <FaGraduationCap className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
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
                          className={`${selectButtonClass} ${
                            !subject || dynamicLevels.length === 0 ? "bg-slate-50!" : ""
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
                          <FaChevronDown className="text-xs text-[#012454]/60 shrink-0 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {gradeDropdownOpen && (
                          <div className={`${menuClass} max-h-60 overflow-y-auto py-1!`}>
                            {dynamicLevels.length > 0 ? (
                              dynamicLevels.map((g) => (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => {
                                    setGrade(g);
                                    setGradeDropdownOpen(false);
                                  }}
                                  className={`flex w-full items-center px-4! py-2.5! text-left text-sm! leading-snug! font-['Inter',sans-serif]! font-medium text-[#012454]! hover:bg-[#07B79A]/10 cursor-pointer ${grade === g ? "bg-[#07B79A]/15 font-semibold!" : ""
                                    }`}
                                >
                                  {g}
                                </button>
                              ))
                            ) : (
                              <div className="p-4! text-center! text-xs text-amber-700 bg-amber-50">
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
                      <div className="mb-2! flex min-h-5 items-center justify-between">
                        <div className="flex items-center gap-2!">
                          <FaTags className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                          <label className={labelClass}>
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
                          className={selectButtonClass}
                        >
                          <span className={`min-w-0 truncate ${pricingPlan ? "font-medium text-[#012454]" : "text-slate-400"}`}>
                            {selectedPlan ? planLabel(selectedPlan) : pricingPlan || "Select a Pricing Plan"}
                          </span>
                          {selectedPlan && (
                            <span className="ml-auto shrink-0 font-semibold text-[#07B79A]">
                              {planPrice(countryPricing, selectedPlan)}
                            </span>
                          )}
                          <FaChevronDown className="text-xs text-[#012454]/60 shrink-0 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {pricingPlanDropdownOpen && (
                          <div className={`${menuClass} max-h-72 overflow-y-auto py-1!`}>
                            {/* A prefilled value that is not one of the plans (e.g. "Book a Free Consultation") */}
                            {pricingPlan && !selectedPlan && (
                              <button
                                type="button"
                                onClick={() => setPricingPlanDropdownOpen(false)}
                                className="flex w-full items-center justify-between px-4! py-2.5! text-left text-sm! leading-snug! font-['Inter',sans-serif]! font-semibold text-[#07B79A] bg-[#07B79A]/15 cursor-pointer"
                              >
                                <span className="truncate">{pricingPlan}</span>
                                <FaCheck className="text-[10px] text-[#07B79A] ml-2 shrink-0 align-[-0.125em]!" aria-hidden="true" />
                              </button>
                            )}
                            {countryPricing.plans.map((plan) => {
                              const isSelected = selectedPlan?.id === plan.id;
                              return (
                                <button
                                  key={plan.id}
                                  type="button"
                                  onClick={() => {
                                    setPricingPlan(planValue(countryPricing, plan));
                                    setPricingPlanDropdownOpen(false);
                                  }}
                                  className={`flex w-full items-center justify-between gap-3 px-4! py-2.5! text-left text-sm! leading-snug! font-['Inter',sans-serif]! font-medium text-[#012454]! hover:bg-[#07B79A]/10 cursor-pointer ${isSelected ? "bg-[#07B79A]/15 font-semibold! text-[#07B79A]!" : ""
                                    }`}
                                >
                                  <span className="min-w-0 leading-snug">{planLabel(plan)}</span>
                                  <span className="ml-auto flex shrink-0 items-center gap-2">
                                    <span className="font-bold text-[#07B79A]">{planPrice(countryPricing, plan)}</span>
                                    {isSelected && (
                                      <FaCheck className="text-[10px] text-[#07B79A] shrink-0 align-[-0.125em]!" aria-hidden="true" />
                                    )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row 5: Category & Topic */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    <div>
                      <div className="mb-2! flex min-h-5 items-center justify-between">
                        <div className="flex items-center gap-2!">
                          <FaFolderTree className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                          <label className={labelClass}>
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
                      <div className="mb-2! flex min-h-5 items-center justify-between">
                        <div className="flex items-center gap-2!">
                          <FaLightbulb className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                          <label className={labelClass}>
                            Specific Topic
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
                    <div className="mb-2! flex min-h-5 items-center justify-between">
                      <div className="flex items-center gap-2!">
                        <FaCommentDots className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className={labelClass}>
                          Learning Goals / Preferred Timings
                        </label>
                      </div>
                      <span className="text-xs! text-slate-400 font-medium">
                        (Optional)
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Mention specific exam boards (e.g. Edexcel, Cambridge, AP), target grades, or preferred tutoring timings..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className={textareaClass}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-12! sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-6! border-t border-[#012454]/10">
                    <div className="flex items-center gap-2! text-xs text-[#012454]/70">
                      <FaLock className="text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <span>Your personal information is safe and securely encrypted.</span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <div className="flex items-center gap-2!">
                          <FaCircleNotch className="text-sm animate-[spin_2s_linear_infinite] align-[-0.125em]!" aria-hidden="true" />
                          <span>Booking Assessment...</span>
                        </div>
                      ) : (
                        <>
                          <span>Book Free Assessment & Trial</span>
                          <FaArrowRight className="align-[-0.125em]!" aria-hidden="true" />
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
