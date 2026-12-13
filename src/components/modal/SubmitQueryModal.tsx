"use client";

import { FaCheck, FaChevronRight, FaUser, FaGlobe, FaChevronDown, FaBookOpen, FaEnvelope, FaGraduationCap, FaChalkboardUser, FaCalendarDay, FaClock, FaMessage, FaShieldHalved, FaSpinner, FaArrowRight } from "react-icons/fa6";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  QUERY_COUNTRIES_LIST,
  SUPPORTED_QUERY_COUNTRIES,
  SupportedCountryCode,
  QUERY_SUBJECTS,
  SupportedSubject,
  getSubjectGradeOptions,
} from "@/config/queryCountryConfig";

interface SubmitQueryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const inputClass =
  "w-full rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-6! py-2.5! text-sm! text-[#012454] outline-none transition-all duration-200 placeholder:text-slate-400! hover:border-[#07B79A] focus:border-[#07B79A] focus:ring-1 focus:ring-[#07B79A] font-['Inter',sans-serif]!";

const inputErrorClass =
  "border-red-500! focus:border-red-500! focus:ring-red-500!";

const SubmitQueryModal: React.FC<SubmitQueryModalProps> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorField, setErrorField] = useState<string | null>(null);

  // Form State
  const [studentName, setStudentName] = useState("");
  const [selectedCountryCode, setSelectedCountryCode] = useState<SupportedCountryCode | "">("");
  const [selectedSubject, setSelectedSubject] = useState<SupportedSubject | "">("");
  const [email, setEmail] = useState("");
  const [yearGrade, setYearGrade] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [sessionDate, setSessionDate] = useState("");
  const [sessionTime, setSessionTime] = useState("");
  const [concern, setConcern] = useState("");

  // Dropdown UI states
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [subjectDropdownOpen, setSubjectDropdownOpen] = useState(false);
  const [yearGradeDropdownOpen, setYearGradeDropdownOpen] = useState(false);

  const selectedCountryConfig = selectedCountryCode
    ? SUPPORTED_QUERY_COUNTRIES[selectedCountryCode]
    : null;

  // Grade options depend on both country and subject
  const availableGradeOptions =
    selectedCountryCode && selectedSubject
      ? getSubjectGradeOptions(selectedCountryCode, selectedSubject)
      : [];

  const handleCountryChange = (code: SupportedCountryCode) => {
    setSelectedCountryCode(code);
    setCountryDropdownOpen(false);
    // Reset grade whenever country changes
    setYearGrade("");
    if (errorField === "country" || errorField === "yearGrade") {
      setErrorField(null);
    }
  };

  const handleSubjectChange = (subj: SupportedSubject) => {
    setSelectedSubject(subj);
    setSubjectDropdownOpen(false);
    // Reset grade whenever subject changes
    setYearGrade("");
    if (errorField === "subject" || errorField === "yearGrade") {
      setErrorField(null);
    }
  };

  const handleModalClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setLoading(false);
      setErrorField(null);
      setStudentName("");
      setSelectedCountryCode("");
      setSelectedSubject("");
      setEmail("");
      setYearGrade("");
      setTeacherName("");
      setSessionDate("");
      setSessionTime("");
      setConcern("");
      setCountryDropdownOpen(false);
      setSubjectDropdownOpen(false);
      setYearGradeDropdownOpen(false);
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentName.trim()) {
      setErrorField("studentName");
      toast.error("Please enter Student Name.");
      return;
    }

    if (!selectedCountryCode) {
      setErrorField("country");
      toast.error("Please select a Country.");
      return;
    }

    if (!selectedSubject) {
      setErrorField("subject");
      toast.error("Please select a Subject.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      setErrorField("email");
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!yearGrade.trim()) {
      setErrorField("yearGrade");
      toast.error(
        `Please select your ${selectedCountryConfig ? selectedCountryConfig.label : "Year / Grade / Class"}.`
      );
      return;
    }

    if (!teacherName.trim()) {
      setErrorField("teacherName");
      toast.error("Please enter Teacher Name.");
      return;
    }

    if (!sessionDate.trim()) {
      setErrorField("sessionDate");
      toast.error("Please select Session Date.");
      return;
    }

    if (!sessionTime.trim()) {
      setErrorField("sessionTime");
      toast.error("Please enter Session Time.");
      return;
    }

    if (!concern.trim()) {
      setErrorField("concern");
      toast.error("Please describe your concern.");
      return;
    }

    setErrorField(null);
    setLoading(true);

    try {
      const response = await fetch("/api/submit-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: studentName.trim(),
          country: selectedCountryCode,
          subject: selectedSubject,
          email: email.trim(),
          yearGrade: yearGrade.trim(),
          teacherName: teacherName.trim(),
          sessionDate: sessionDate.trim(),
          sessionTime: sessionTime.trim(),
          concern: concern.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.field) setErrorField(data.field);
        toast.error(data.message || "Failed to submit query. Please try again.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
      toast.success(
        data.message || "Your query has been submitted successfully!"
      );
    } catch (err) {
      console.error("Submit Query Error:", err);
      toast.error("Something went wrong. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleModalClose();
      }}
    >
      <AnimatePresence>
        {isOpen && (
          <DialogContent className="max-w-2xl! lg:max-w-3xl! w-[95vw] p-0! [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-white! shadow-[0_25px_70px_rgba(1,36,84,0.22)] rounded-none! overflow-hidden!">
            {/* Top Accent Gradient Bar matching AssessmentModal design */}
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
                  Query Submitted
                </span>

                <h3 className="mt-2! text-2xl sm:text-3xl font-bold text-[#012454] font-['DM Sans',sans-serif]!">
                  Thank You, {studentName}!
                </h3>

                <p className="mt-2! text-sm text-[#012454]/80 max-w-md mx-auto! leading-relaxed">
                  Your query regarding your{" "}
                  <strong className="text-[#07B79A]">{selectedSubject}</strong> session
                  with <strong className="text-[#07B79A]">{teacherName}</strong> has
                  been received. A confirmation email has been sent to{" "}
                  <span className="font-semibold text-[#012454]">{email}</span>. Our
                  academic team will review your concern and get in touch with you
                  shortly.
                </p>

                {/* Query Summary Card */}
                <div className="mt-6 rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-[#F4F7FC] p-6! text-left max-w-md mx-auto! text-xs sm:text-sm space-y-1.5">
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Country:</span>
                    <strong className="text-[#012454]">
                      {selectedCountryConfig?.name}
                    </strong>
                  </div>
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Subject:</span>
                    <strong className="text-[#07B79A]">{selectedSubject}</strong>
                  </div>
                  <div className="flex justify-between text-[#012454]/70">
                    <span>{selectedCountryConfig?.label || "Year / Grade"}:</span>
                    <strong className="text-[#012454]">{yearGrade}</strong>
                  </div>
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Teacher Name:</span>
                    <strong className="text-[#012454]">{teacherName}</strong>
                  </div>
                  <div className="flex justify-between text-[#012454]/70">
                    <span>Session:</span>
                    <strong className="text-[#07B79A]">
                      {sessionDate} at {sessionTime}
                    </strong>
                  </div>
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
                      <span>Close</span>
                      <FaChevronRight className="text-[10px] align-[-0.125em]!" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              /* =========================================================
                  FORM
              ========================================================= */
              <div className="max-h-[92vh] overflow-y-auto [scrollbar-color:#07B79A_#f1f5f9] [scrollbar-width:thin]">
                {/* Header Card */}
                <div className="border-b border-[#012454]/10 bg-gradient-to-r from-[#F4F7FC] via-white to-[#F0FAF8] px-6 py-6! sm:px-8 text-center!">
                  <DialogHeader className="flex flex-col justify-center items-center">
                    <DialogTitle className="text-2xl sm:text-3xl font-bold text-[#012454] font-['DM Sans',sans-serif]! tracking-tight">
                      Submit Your Query
                    </DialogTitle>
                    <DialogDescription className="mt-1! text-xs sm:text-sm text-[#012454]/75">
                      Have a query or feedback regarding your session? Fill out the details below.
                    </DialogDescription>
                  </DialogHeader>
                </div>

                {/* Form Body */}
                <form
                  onSubmit={handleSubmit}
                  className="p-6 sm:p-9 space-y-5 sm:space-y-6"
                >
                  {/* Row 1: Student Name & Country */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    {/* Student Name */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaUser className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Student Name <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <input
                        type="text"
                        placeholder="e.g. John Smith"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          if (errorField === "studentName") setErrorField(null);
                        }}
                        className={`${inputClass} ${
                          errorField === "studentName" ? inputErrorClass : ""
                        }`}
                        required
                      />
                      {errorField === "studentName" && (
                        <p className="mt-1! text-xs text-red-500">
                          Student Name is required.
                        </p>
                      )}
                    </div>

                    {/* Country */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaGlobe className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Country <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setCountryDropdownOpen(!countryDropdownOpen);
                            setSubjectDropdownOpen(false);
                            setYearGradeDropdownOpen(false);
                          }}
                          className={`flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-3.5 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer ${
                            errorField === "country" ? inputErrorClass : ""
                          }`}
                        >
                          {selectedCountryConfig ? (
                            <span className="flex items-center gap-2.5 font-medium truncate">
                              <img
                                src={selectedCountryConfig.flag}
                                alt={selectedCountryConfig.name}
                                className="h-3.5! w-5! rounded-none! object-cover shrink-0"
                              />
                              <span className="truncate">
                                {selectedCountryConfig.name}
                              </span>
                            </span>
                          ) : (
                            <span className="text-slate-400 font-medium">
                              Select country
                            </span>
                          )}
                          <FaChevronDown className="text-xs text-[#012454]/60 ml-2 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {countryDropdownOpen && (
                          <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                            {QUERY_COUNTRIES_LIST.map((c) => (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() =>
                                  handleCountryChange(c.code as SupportedCountryCode)
                                }
                                className={`flex w-full items-center justify-between gap-4! px-3.5 py-2! text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${
                                  selectedCountryCode === c.code
                                    ? "bg-[#07B79A]/15 font-bold"
                                    : ""
                                }`}
                              >
                                <div className="flex items-center gap-2.5 truncate">
                                  <img
                                    src={c.flag}
                                    alt={c.name}
                                    className="h-3.5! w-5! rounded-none! object-cover shrink-0"
                                  />
                                  <span className="truncate">{c.name}</span>
                                </div>
                                <span className="text-[11px] font-bold text-[#07B79A] shrink-0">
                                  {c.code}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      {errorField === "country" && (
                        <p className="mt-1! text-xs text-red-500">
                          Please select a country.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Subject & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    {/* Subject (Dropdown with 6 subjects) */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaBookOpen className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Subject <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setSubjectDropdownOpen(!subjectDropdownOpen);
                            setCountryDropdownOpen(false);
                            setYearGradeDropdownOpen(false);
                          }}
                          className={`flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-3.5 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer ${
                            errorField === "subject" ? inputErrorClass : ""
                          }`}
                        >
                          <span
                            className={`truncate font-medium ${
                              selectedSubject
                                ? "text-[#012454]"
                                : "text-slate-400 font-normal"
                            }`}
                          >
                            {selectedSubject || "Select subject"}
                          </span>
                          <FaChevronDown className="text-xs text-[#012454]/60 ml-2 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {subjectDropdownOpen && (
                          <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                            {QUERY_SUBJECTS.map((subj) => (
                              <button
                                key={subj}
                                type="button"
                                onClick={() => handleSubjectChange(subj)}
                                className={`flex w-full items-center px-3.5 py-2! text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${
                                  selectedSubject === subj
                                    ? "bg-[#07B79A]/15 font-bold text-[#07B79A]"
                                    : ""
                                }`}
                              >
                                {subj}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      {errorField === "subject" && (
                        <p className="mt-1! text-xs text-red-500">
                          Please select a subject.
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaEnvelope className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Your Email <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorField === "email") setErrorField(null);
                        }}
                        className={`${inputClass} ${
                          errorField === "email" ? inputErrorClass : ""
                        }`}
                        required
                      />
                      {errorField === "email" && (
                        <p className="mt-1! text-xs text-red-500">
                          Please enter a valid email address.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Year / Grade / Class & Teacher Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    {/* Year / Grade / Class (dynamic options dependent on country & subject) */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaGraduationCap className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          {selectedCountryConfig
                            ? selectedCountryConfig.label
                            : "Year / Grade / Class"}{" "}
                          <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          disabled={!selectedCountryConfig || !selectedSubject}
                          onClick={() => {
                            if (!selectedCountryConfig || !selectedSubject) return;
                            setYearGradeDropdownOpen(!yearGradeDropdownOpen);
                            setCountryDropdownOpen(false);
                            setSubjectDropdownOpen(false);
                          }}
                          className={`flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-3.5 text-sm text-left text-[#012454] transition hover:border-[#07B79A] cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 ${
                            errorField === "yearGrade" ? inputErrorClass : ""
                          }`}
                        >
                          <span className="font-medium truncate">
                            {!selectedCountryConfig && !selectedSubject
                              ? "Select country & subject first"
                              : !selectedCountryConfig
                              ? "Select country first"
                              : !selectedSubject
                              ? "Select subject first"
                              : yearGrade ||
                                `Select ${selectedCountryConfig.label}`}
                          </span>
                          <FaChevronDown className="text-xs text-[#012454]/60 ml-2 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {yearGradeDropdownOpen &&
                          selectedCountryConfig &&
                          selectedSubject && (
                            <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                              {availableGradeOptions.map((option) => (
                                <button
                                  key={option}
                                  type="button"
                                  onClick={() => {
                                    setYearGrade(option);
                                    setYearGradeDropdownOpen(false);
                                    if (errorField === "yearGrade")
                                      setErrorField(null);
                                  }}
                                  className={`flex w-full items-center px-3.5 py-2! text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 cursor-pointer ${
                                    yearGrade === option
                                      ? "bg-[#07B79A]/15 font-bold text-[#07B79A]"
                                      : ""
                                  }`}
                                >
                                  {option}
                                </button>
                              ))}
                            </div>
                          )}
                      </div>
                      {errorField === "yearGrade" && (
                        <p className="mt-1! text-xs text-red-500">
                          Please select your{" "}
                          {selectedCountryConfig
                            ? selectedCountryConfig.label
                            : "Year / Grade / Class"}
                          .
                        </p>
                      )}
                    </div>

                    {/* Teacher Name */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaChalkboardUser className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Teacher Name <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <input
                        type="text"
                        placeholder="e.g. Ms. Sarah"
                        value={teacherName}
                        onChange={(e) => {
                          setTeacherName(e.target.value);
                          if (errorField === "teacherName") setErrorField(null);
                        }}
                        className={`${inputClass} ${
                          errorField === "teacherName" ? inputErrorClass : ""
                        }`}
                        required
                      />
                      {errorField === "teacherName" && (
                        <p className="mt-1! text-xs text-red-500">
                          Teacher Name is required.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 4: Session Date & Session Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6! sm:gap-5">
                    {/* Session Date */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaCalendarDay className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Session Date <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <input
                        type="date"
                        value={sessionDate}
                        onChange={(e) => {
                          setSessionDate(e.target.value);
                          if (errorField === "sessionDate") setErrorField(null);
                        }}
                        className={`${inputClass} ${
                          errorField === "sessionDate" ? inputErrorClass : ""
                        }`}
                        required
                      />
                      {errorField === "sessionDate" && (
                        <p className="mt-1! text-xs text-red-500">
                          Session Date is required.
                        </p>
                      )}
                    </div>

                    {/* Session Time */}
                    <div>
                      <div className="mb-2! flex items-center gap-2!">
                        <FaClock className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Session Time <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <input
                        type="text"
                        placeholder="e.g. 4:00 PM (or 16:00 BST / EST)"
                        value={sessionTime}
                        onChange={(e) => {
                          setSessionTime(e.target.value);
                          if (errorField === "sessionTime") setErrorField(null);
                        }}
                        className={`${inputClass} ${
                          errorField === "sessionTime" ? inputErrorClass : ""
                        }`}
                        required
                      />
                      {errorField === "sessionTime" && (
                        <p className="mt-1! text-xs text-red-500">
                          Session Time is required.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 5: Your Concern (textarea) */}
                  <div>
                    <div className="mb-2! flex items-center justify-between">
                      <div className="flex items-center gap-2!">
                        <FaMessage className="text-[11px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                        <label className="text-xs font-semibold uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Your Concern <span className="text-red-500">*</span>
                        </label>
                      </div>
                    </div>
                    <textarea
                      rows={4}
                      placeholder="Please share details about your query or concern regarding this session..."
                      value={concern}
                      onChange={(e) => {
                        setConcern(e.target.value);
                        if (errorField === "concern") setErrorField(null);
                      }}
                      className={`${inputClass} resize-none ${
                        errorField === "concern" ? inputErrorClass : ""
                      }`}
                      required
                    />
                    {errorField === "concern" && (
                      <p className="mt-1! text-xs text-red-500">
                        Your Concern is required.
                      </p>
                    )}
                  </div>

                  {/* Footer & Submit Button */}
                  <div className="pt-12! sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-6! border-t border-[#012454]/10">
                    <div className="flex items-center gap-2! text-xs text-[#012454]/70">
                      <FaShieldHalved className="text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <span>Dedicated Academic & Tutor Support</span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto"
                    >
                      {loading ? (
                        <>
                          <span>Submitting Query...</span>
                          <FaSpinner className="animate-spin align-[-0.125em]!" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>Submit Query</span>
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

export default SubmitQueryModal;
