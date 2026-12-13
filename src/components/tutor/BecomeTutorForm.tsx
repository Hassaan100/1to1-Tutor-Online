"use client";

import { FaCheck, FaRotateRight, FaArrowRight, FaCamera, FaImage, FaCloudArrowUp, FaCircleCheck, FaUser, FaEnvelope, FaPhone, FaChevronDown, FaGlobe, FaLocationDot, FaFlag, FaVenusMars, FaGraduationCap, FaBriefcase, FaBookOpen, FaMagnifyingGlass, FaChalkboardUser, FaIdCard, FaFileLines, FaCalendarDays, FaClock, FaEarthAmericas, FaFilePdf, FaUpload, FaVideo, FaFileVideo, FaChevronLeft, FaCircleNotch, FaPaperPlane, FaLock, FaFileShield, FaSun, FaCloudSun, FaMoon, FaPlus } from "react-icons/fa6";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { motion } from "framer-motion";

/* =========================================================
   CLOUDINARY CONFIG
========================================================= */

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "YOUR_CLOUD_NAME";

const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? "YOUR_UNSIGNED_PRESET";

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
  gender: string;
  nationality: string;

  subjects: string[];
  qualification: string;
  experienceYears: string;

  experienceDetails: string;
  introduction: string;
  coverLetter: string;

  availability: string;
  preferredTime: string;
  teachingTimeZone: string;
};

type PhoneCountryCode =
  | "+44"
  | "+1"
  | "+353"
  | "+971"
  | "+966"
  | "+64"
  | "+61"
  | "+974";

type CountryOption = {
  name: string;
  code: PhoneCountryCode;
  flag: string;
};

type VideoUploadStatus = "idle" | "uploading" | "done" | "error";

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
  gender: "",
  nationality: "",

  subjects: [],
  qualification: "",
  experienceYears: "",

  experienceDetails: "",
  introduction: "",
  coverLetter: "",

  availability: "",
  preferredTime: "",
  teachingTimeZone: "",
};

/* =========================================================
   FORM SETTINGS
========================================================= */

const TOTAL_STEPS = 5;

/* =========================================================
   STEP LABELS (TOP STEPPER)
========================================================= */

const stepLabels = [
  {
    stepNum: "01",
    title: "Personal Info",
    shortTitle: "Personal",
    icon: FaUser,
  },
  {
    stepNum: "02",
    title: "Teaching Profile",
    shortTitle: "Profile",
    icon: FaGraduationCap,
  },
  {
    stepNum: "03",
    title: "Experience & Bio",
    shortTitle: "Experience",
    icon: FaBriefcase,
  },
  {
    stepNum: "04",
    title: "Availability",
    shortTitle: "Schedule",
    icon: FaCalendarDays,
  },
  {
    stepNum: "05",
    title: "Documents",
    shortTitle: "Documents",
    icon: FaFileShield,
  },
];

/* =========================================================
   COUNTRY OPTIONS (Including Canada)
========================================================= */

const countryOptions: CountryOption[] = [
  {
    name: "United Kingdom",
    code: "+44",
    flag: "/images/flags/gb.svg",
  },
  {
    name: "United States",
    code: "+1",
    flag: "/images/flags/us.svg",
  },
  {
    name: "Canada",
    code: "+1",
    flag: "/images/flags/ca.svg",
  },
  {
    name: "Ireland",
    code: "+353",
    flag: "/images/flags/ie.svg",
  },
  {
    name: "United Arab Emirates",
    code: "+971",
    flag: "/images/flags/ae.svg",
  },
  {
    name: "Saudi Arabia",
    code: "+966",
    flag: "/images/flags/sa.svg",
  },
  {
    name: "Australia",
    code: "+61",
    flag: "/images/flags/au.svg",
  },
  {
    name: "Qatar",
    code: "+974",
    flag: "/images/flags/qa.svg",
  },
  {
    name: "New Zealand",
    code: "+64",
    flag: "/images/flags/nz.svg",
  },
];

const nationalityOptions = [
  "British",
  "American",
  "Canadian",
  "Emirati",
  "New Zealander",
  "Australian",
  "Qatari",
  "Pakistani",
  "Indian",
  "South African",
  "Other",
];

const genderOptions = ["Male", "Female", "Prefer not to say"];

const subjectOptions = [
  "Biology",
  "Chemistry",
  "English",
  "General Science",
  "Mathematics",
  "Physics",
];

const qualificationOptions = [
  "High School Diploma / A-Levels",
  "Bachelor's Degree (BSc / BA / BEd)",
  "Master's Degree (MSc / MA / MEd)",
  "Doctorate / PhD",
  "Certified Islamic / Tajweed Scholar (Ijazah)",
  "Teaching Certification (PGCE / QTS / CELTA)",
  "Other Professional Certification",
];

const experienceOptions = [
  "Less than 1 year",
  "1 - 3 years",
  "3 - 5 years",
  "5 - 10 years",
  "10+ years (Master Educator)",
];

const timeZoneOptions = [
  "UTC+00:00 — United Kingdom (GMT / BST)",
  "UTC−05:00 — United States / Canada (Eastern Time)",
  "UTC−06:00 — United States / Canada (Central Time)",
  "UTC−07:00 — United States / Canada (Mountain Time)",
  "UTC−08:00 — United States / Canada (Pacific Time)",
  "UTC+04:00 — United Arab Emirates (GST)",
  "UTC+12:00 — New Zealand (NZST)",
  "UTC+10:00 — Australia (AEST)",
  "UTC+09:30 — Australia (ACST)",
  "UTC+08:00 — Australia (AWST)",
  "UTC+03:00 — Qatar (AST)",
  "UTC+05:00 — Pakistan (PKT)",
];

const phonePatterns: Record<
  PhoneCountryCode,
  {
    maxLength: number;
    placeholder: string;
  }
> = {
  "+44": { maxLength: 10, placeholder: "7123 456789" },
  "+1": { maxLength: 10, placeholder: "202 555 0123" },
  "+353": { maxLength: 10, placeholder: "85 123 4567" },
  "+971": { maxLength: 9, placeholder: "50 123 4567" },
  "+966": { maxLength: 9, placeholder: "50 123 4567" },
  "+64": { maxLength: 9, placeholder: "21 123 4567" },
  "+61": { maxLength: 9, placeholder: "412 345 678" },
  "+974": { maxLength: 8, placeholder: "3312 3456" },
};

const availabilityOptions = [
  { id: "Weekdays", label: "Weekdays", desc: "Monday to Friday" },
  { id: "Weekends", label: "Weekends", desc: "Saturday & Sunday" },
  { id: "Weekdays & Weekends", label: "All Week", desc: "Full availability" },
  { id: "Flexible", label: "Flexible", desc: "Custom schedule" },
];

const preferredTimeOptions = [
  { id: "Morning", label: "Morning", time: "08:00 AM – 12:00 PM", icon: FaSun },
  { id: "Evening", label: "Afternoon / Evening", time: "01:00 PM – 06:00 PM", icon: FaCloudSun },
  { id: "Night", label: "Night", time: "06:00 PM – 11:00 PM", icon: FaMoon },
];

/* Input with NO border-radius (sharp corners) */
const inputClass =
  "w-full rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-6! py-4! text-sm! text-[#012454] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[#07B79A] focus:border-[#07B79A] focus:ring-1 focus:ring-[#07B79A] font-['Inter',sans-serif]!";

/* =========================================================
   CLOUDINARY UPLOAD HELPER
========================================================= */

function uploadVideoToCloudinary(
  file: File,
  onProgress: (percent: number) => void,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/video/upload`;
    const body = new FormData();
    body.append("file", file);
    body.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          if (data.secure_url) {
            resolve(data.secure_url as string);
          } else {
            reject(new Error("Cloudinary did not return a video URL."));
          }
        } catch {
          reject(new Error("Invalid response from Cloudinary."));
        }
      } else {
        reject(new Error(`Cloudinary upload failed (status ${xhr.status}).`));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error while uploading video."));
    };

    xhr.send(body);
  });
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function BecomeTutorForm() {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<TutorFormValues>(initialValues);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailChecking, setEmailChecking] = useState(false);

  // Custom Dropdown Open States (ALL SELECT FIELDS ARE CUSTOM DROPDOWNS)
  const [countryOpen, setCountryOpen] = useState(false);
  const [phoneCountryOpen, setPhoneCountryOpen] = useState(false);
  const [nationalityOpen, setNationalityOpen] = useState(false);
  const [qualificationOpen, setQualificationOpen] = useState(false);
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [timeZoneOpen, setTimeZoneOpen] = useState(false);

  // Specific country selected for phone code & flag
  const [selectedPhoneCountry, setSelectedPhoneCountry] = useState<CountryOption>(
    countryOptions[0] ?? {
      name: "United Kingdom",
      code: "+44",
      flag: "/images/flags/gb.svg",
    }
  );

  const [subjectSearch, setSubjectSearch] = useState("");

  // Files
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  // Video State
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [videoStatus, setVideoStatus] = useState<VideoUploadStatus>("idle");
  const [videoProgress, setVideoProgress] = useState(0);

  // Agreement
  const [agreeTerms, setAgreeTerms] = useState(false);

  const filteredSubjects = useMemo(() => {
    const search = subjectSearch.trim().toLowerCase();
    if (!search) return subjectOptions;
    return subjectOptions.filter((s) => s.toLowerCase().includes(search));
  }, [subjectSearch]);

  const handleChange = (field: keyof TutorFormValues, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const closeAllDropdowns = () => {
    setCountryOpen(false);
    setPhoneCountryOpen(false);
    setNationalityOpen(false);
    setQualificationOpen(false);
    setExperienceOpen(false);
    setTimeZoneOpen(false);
  };

  const handleCountrySelect = (country: CountryOption) => {
    handleChange("country", country.name);
    setCountryOpen(false);
  };

  const handlePhoneCountrySelect = (country: CountryOption) => {
    setSelectedPhoneCountry(country);
    setPhoneCountryOpen(false);
    handleChange("phone", "");
  };

  const handleSubjectToggle = (subject: string) => {
    setValues((prev) => {
      const exists = prev.subjects.includes(subject);
      return {
        ...prev,
        subjects: exists
          ? prev.subjects.filter((item) => item !== subject)
          : [...prev.subjects, subject],
      };
    });
  };

  const removeSubject = (subject: string) => {
    setValues((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((item) => item !== subject),
    }));
  };

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Profile image must be JPG, PNG, or WebP.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Profile image must be smaller than 5MB.");
      return;
    }

    setProfileImage(file);
    setProfileImagePreview(URL.createObjectURL(file));
    e.target.value = "";
  };

  const handleCVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowedTypes.includes(file.type)) {
      toast.error("CV must be a PDF, DOC, or DOCX file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("CV must be smaller than 10MB.");
      return;
    }

    setCvFile(file);
    e.target.value = "";
  };

  const handleVideoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      toast.error("Please upload a valid video file.");
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      toast.error("Video must be smaller than 100MB.");
      return;
    }

    setVideoFile(file);
    setVideoUrl("");
    setVideoStatus("uploading");
    setVideoProgress(0);

    try {
      const uploadedUrl = await uploadVideoToCloudinary(file, (percent) =>
        setVideoProgress(percent),
      );
      setVideoUrl(uploadedUrl);
      setVideoStatus("done");
      toast.success("Video introduction uploaded successfully!");
    } catch (error) {
      console.error("Cloudinary video upload failed:", error);
      toast.error("Video upload failed. Please try again.");
      setVideoStatus("error");
      setVideoFile(null);
    }
  };

  const validateStep = (currentStep: number) => {
    if (currentStep === 1) {
      const required = [
        values.firstName,
        values.lastName,
        values.email,
        values.phone,
        values.country,
        values.city,
        values.gender,
        values.nationality,
      ];
      if (required.some((v) => !v || v.trim() === "")) {
        toast.error("Please fill in all required personal details.");
        return false;
      }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(values.email)) {
        toast.error("Please enter a valid email address.");
        return false;
      }
      const settings = phonePatterns[selectedPhoneCountry.code];
      if (values.phone.length !== settings.maxLength) {
        toast.error(`Please enter a valid ${selectedPhoneCountry.code} phone number.`);
        return false;
      }
      if (!profileImage) {
        toast.error("Please upload your professional profile picture.");
        return false;
      }
    }

    if (currentStep === 2) {
      if (values.subjects.length === 0) {
        toast.error("Please select at least one subject you teach.");
        return false;
      }
      if (!values.qualification.trim() || !values.experienceYears.trim()) {
        toast.error("Please select your highest qualification and teaching experience.");
        return false;
      }
    }

    if (currentStep === 3) {
      if (
        !values.experienceDetails.trim() ||
        !values.introduction.trim() ||
        !values.coverLetter.trim()
      ) {
        toast.error("Please complete your experience summary, bio, and cover letter.");
        return false;
      }
    }

    if (currentStep === 4) {
      if (!values.availability || !values.preferredTime || !values.teachingTimeZone) {
        toast.error("Please complete your availability, preferred time slot, and timezone.");
        return false;
      }
    }

    if (currentStep === 5) {
      if (!cvFile) {
        toast.error("Please upload your updated CV / Resume.");
        return false;
      }
      if (videoStatus === "uploading") {
        toast.error("Your video is still uploading. Please wait.");
        return false;
      }
      if (!videoFile || videoStatus !== "done" || !videoUrl) {
        toast.error("Please upload your 5-minute video introduction.");
        return false;
      }
      if (!agreeTerms) {
        toast.error("Please accept the tutor code of conduct to proceed.");
        return false;
      }
    }

    return true;
  };

  const handleNext = async () => {
    if (!validateStep(step)) return;

    // On step 1, check if email already exists in the database
    if (step === 1) {
      setEmailChecking(true);
      try {
        const res = await fetch(
          `/api/become-a-tutor/check-email?email=${encodeURIComponent(values.email)}`
        );
        const data = await res.json();
        if (data.exists) {
          toast.error("This email is already registered. Please use a different email address.");
          setEmailChecking(false);
          return;
        }
      } catch {
        // If the check fails (network error etc.), allow the user to continue
        // The final submission will catch duplicates anyway
        console.warn("Email uniqueness check failed, proceeding.");
      } finally {
        setEmailChecking(false);
      }
    }

    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
    closeAllDropdowns();
    window.scrollTo({ top: 250, behavior: "smooth" });
  };

  const handlePrev = () => {
    setStep((prev) => Math.max(prev - 1, 1));
    closeAllDropdowns();
    window.scrollTo({ top: 250, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!validateStep(5)) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("firstName", values.firstName);
      formData.append("lastName", values.lastName);
      formData.append("email", values.email);
      formData.append("phone", values.phone);
      formData.append("phoneCountryCode", selectedPhoneCountry.code);
      formData.append("country", values.country);
      formData.append("city", values.city);
      formData.append("gender", values.gender);
      formData.append("nationality", values.nationality);

      formData.append("subjects", JSON.stringify(values.subjects));
      formData.append("qualification", values.qualification);
      formData.append("experienceYears", values.experienceYears);

      formData.append("experienceDetails", values.experienceDetails);
      formData.append("introduction", values.introduction);
      formData.append("coverLetter", values.coverLetter);

      formData.append("availability", values.availability);
      formData.append("preferredTime", values.preferredTime);
      formData.append("teachingTimeZone", values.teachingTimeZone);

      if (profileImage) formData.append("profileImage", profileImage);
      if (cvFile) formData.append("cv", cvFile);
      if (videoUrl) formData.append("videoUrl", videoUrl);

      const response = await fetch("/api/become-a-tutor", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        toast.error(result.message || "Failed to submit application.");
        return;
      }

      setSubmitted(true);
      toast.success("Thank you! We have received your tutor application.");
      window.scrollTo({ top: 150, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = Math.round(((step - 1) / (TOTAL_STEPS - 1)) * 100);
  const activeCountry = countryOptions.find((c) => c.name === values.country);

  /* =========================================================
     SUCCESS SCREEN
  ========================================================= */
  if (submitted) {
    return (
      <div className="mx-auto! max-w-4xl! rounded-xl! [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-white! p-8 text-center! shadow-[0_25px_70px_rgba(1,36,84,0.08)] sm:p-14">
        <div className="mx-auto! flex h-20 w-20 items-center justify-center rounded-full! bg-[#07B79A] text-white! [box-shadow:0_1rem_3rem_rgba(0,0,0,.175)]!">
          <FaCheck className="text-3xl align-[-0.125em]!" aria-hidden="true" />
        </div>

        <span className="mt-12! inline-block rounded-xl! bg-[#07B79A]/20 px-6! py-1.5 text-xs font-bold uppercase! tracking-wider text-[#012454]">
          Application Received
        </span>

        <h2 className="mt-4! text-3xl font-extrabold text-[#012454] sm:text-4xl font-['DM Sans',sans-serif]">
          Welcome to the 1to1 Tutor Team!
        </h2>

        <p className="mx-auto! mt-6! max-w-xl text-sm sm:text-base leading-relaxed text-[#012454]">
          Thank you, <strong className="text-[#07B79A]">{values.firstName} {values.lastName}</strong>!
          We have received your application. A confirmation email has been sent to{" "}
          <strong className="text-[#012454]">{values.email}</strong>. Our academic team will review your profile and contact you shortly.
        </p>

        <div className="mt-8 rounded-xl! [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-[#F4F7FC] p-6 text-left">
          <h4 className="text-xs! font-bold! uppercase! tracking-wider text-[#012454] font-['DM Sans',sans-serif]!">
            Next Steps in Your Onboarding:
          </h4>
          <div className="mt-6! grid gap-6! sm:grid-cols-3">
            <div className="rounded-xl! bg-white! p-6! [border:1px_solid_#dee2e6]! border-[#012454]/15 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!">
              <span className="flex h-7 w-7 items-center justify-center rounded-full! bg-[#012454] text-xs font-bold text-white!">1</span>
              <p className="mt-2! text-sm font-bold text-[#012454]">Review (24-48h)</p>
              <p className="mt-1! text-xs text-[#012454]/80">We review your CV, subjects, and video introduction.</p>
            </div>
            <div className="rounded-xl! bg-white! p-6! [border:1px_solid_#dee2e6]! border-[#012454]/15 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!">
              <span className="flex h-7 w-7 items-center justify-center rounded-full! bg-[#07B79A] text-xs font-bold text-white!">2</span>
              <p className="mt-2! text-sm font-bold text-[#012454]">Quick 15-Min Chat</p>
              <p className="mt-1! text-xs text-[#012454]/80">A brief introductory video call to discuss your schedule.</p>
            </div>
            <div className="rounded-xl! bg-white! p-6! [border:1px_solid_#dee2e6]! border-[#012454]/15 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!">
              <span className="flex h-7 w-7 items-center justify-center rounded-full! bg-[#012454] text-xs font-bold text-white!">3</span>
              <p className="mt-2! text-sm font-bold text-[#012454]">Start Teaching</p>
              <p className="mt-1! text-xs text-[#012454]/80">Get verified tutor portal access and meet students.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6!">
          <button
            type="button"
            onClick={() => {
              setValues(initialValues);
              setStep(1);
              setSubmitted(false);
              setProfileImage(null);
              setProfileImagePreview(null);
              setCvFile(null);
              setVideoFile(null);
              setVideoUrl("");
              setVideoStatus("idle");
            }}
            className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto"
          >
            <FaRotateRight className="text-xs align-[-0.125em]!" aria-hidden="true" />
            <span>Submit Another Application</span>
          </button>

          <Link
            href="/"
            className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto"
          >
            <span>Return to Home</span>
            <FaArrowRight className="text-xs align-[-0.125em]!" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  /* =========================================================
     MAIN FORM (MODERN CARD WITH TOP STEPPER - NO RADIUS)
  ========================================================= */
  return (
    <div className="mx-auto! w-full max-w-5xl!">
      <div className="relative rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-white! shadow-[0_25px_70px_rgba(1,36,84,0.08)]">

        {/* ===================================================
            HEADER CARD WITH BRAND ACCENT
        ==================================================== */}
        <div className="relative border-b border-[#012454]/10 bg-gradient-to-r from-[#F4F7FC] via-white to-[#F0FAF8] px-6 py-6 text-center! sm:px-10">
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center gap-2! rounded-full bg-[#108E85]/10 px-6! py-2! mb-6! w-fit!"
            >
              <span className="h-2 w-2 rounded-full bg-[#108E85]" />
              <span className="text-xs! lg:text-sm! font-bold! uppercase! tracking-wider! text-[#108E85]">
                Join Our Educator Network
              </span>
            </motion.div>

            <h2 className="mt-2! text-4xl! sm:text-[46px]! font-bold text-[#012454] font-['DM Sans',sans-serif]!">
              Become a Tutor
            </h2>

            <p className="mt-1! max-w-xl text-xs sm:text-sm leading-relaxed text-[#012454]/80">
              Share your knowledge and teach 1-to-1 students worldwide. Complete the application below to get started.
            </p>
          </div>
        </div>

        {/* ===================================================
            TOP HORIZONTAL STEPPER
        ==================================================== */}
        <div className="border-b border-[#012454]/10 bg-white! px-6! py-12! sm:px-8 sm:py-6">
          <div className="relative">
            {/* Background connecting track */}
            <div className="absolute left-[36px] right-[36px] top-[20px] hidden h-[3px] bg-slate-200 sm:block">
              <div
                className="h-full bg-[#07B79A] transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Stepper Grid (5 Steps) */}
            <div className="relative grid grid-cols-5 gap-1! sm:gap-3">
              {stepLabels.map((item, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === step;
                const isCompleted = stepNumber < step;

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      if (stepNumber < step) {
                        setStep(stepNumber);
                      }
                    }}
                    disabled={stepNumber > step}
                    className="group flex flex-col items-center text-center! transition-all focus:outline-none"
                  >
                    <div
                      className={`relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-none! border-2 transition-all duration-300 ${isActive
                        ? "border-[#07B79A] bg-[#012454] text-white! shadow-md shadow-[#012454]/25 scale-105"
                        : isCompleted
                          ? "border-[#07B79A] bg-[#07B79A] text-white! [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]! cursor-pointer hover:scale-105"
                          : "border-slate-200 bg-slate-100 text-[#012454]/40 opacity-70 cursor-not-allowed"
                        }`}
                    >
                      {isCompleted ? (
                        <FaCheck className="text-sm align-[-0.125em]!" aria-hidden="true" />
                      ) : (
                        <item.icon className="text-xs sm:text-sm align-[-0.125em]!" aria-hidden="true" />
                      )}
                    </div>

                    <div className="mt-2!">
                      <p
                        className={`text-[10px] hidden md:block font-bold uppercase! tracking-wider sm:text-xs font-['DM Sans',sans-serif]! ${isActive
                          ? "text-[#012454]"
                          : isCompleted
                            ? "text-[#07B79A]"
                            : "text-[#012454]/50"
                          }`}
                      >
                        {item.shortTitle}
                      </p>
                      <span className="hidden text-[10px] text-[#012454]/60 sm:block font-sans">
                        Step {item.stepNum}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Linear Progress */}
          <div className="mt-4! sm:hidden">
            <div className="mb-1! flex items-center justify-between text-xs">
              <span className="font-semibold text-[#012454]">Step {step} of {TOTAL_STEPS}</span>
              <span className="font-bold text-[#07B79A]">{progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200">
              <div
                className="h-full bg-[#07B79A] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* ===================================================
            FORM STEP CONTENT
        ==================================================== */}
        <div className="px-6 py-6 sm:px-10 sm:py-8">

          {/* Step Subheading */}
          <div className="mb-6">
            <div className="mb-4! inline-flex items-center gap-2! rounded-none! bg-[#012454]/10 px-4! py-1! text-xs font-bold uppercase! tracking-wider text-[#012454]">
              <span className="h-1.5 w-1.5 rounded-none! bg-[#07B79A]" />
              Step {step} of {TOTAL_STEPS} — {stepLabels[step - 1]?.title ?? "Step"}
            </div>

            <h3 className="mt-2! text-xl! lg:text-3xl! font-bold! text-[#012454] font-['DM Sans',sans-serif]!">
              {step === 1 && "Tell Us About Yourself"}
              {step === 2 && "Your Teaching Profile & Subjects"}
              {step === 3 && "Teaching Experience & Methodology"}
              {step === 4 && "Weekly Availability & Schedule"}
              {step === 5 && "Verification Documents & Video"}
            </h3>

            <p className="mt-1! text-xs sm:text-sm text-[#012454]/75">
              {step === 1 && "Please enter your contact details and upload your photo."}
              {step === 2 && "Select the subjects you teach, your qualification, and experience level."}
              {step === 3 && "Tell us about your background, student bio, and teaching style."}
              {step === 4 && "Specify your preferred time slots and primary teaching timezone."}
              {step === 5 && "Upload your CV and a 5-minute video introduction to complete your application."}
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>

            {/* =================================================
                STEP 1: PERSONAL INFORMATION
            ================================================== */}
            {step === 1 && (
              <div className="space-y-5">

                {/* Profile Photo Uploader */}
                <div className="rounded-xl [border:1px_solid_#dee2e6]! border-[#012454]/15 bg-[#F4F7FC] p-6! sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6!">
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden! rounded-xl border-2 border-[#07B79A] bg-white! [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]! flex items-center justify-center">
                        {profileImagePreview ? (
                          <img
                            src={profileImagePreview}
                            alt="Profile preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <FaCamera className="text-xl text-[#012454]/40 align-[-0.125em]!" aria-hidden="true" />
                        )}
                      </div>

                      <div className="flex flex-col gap-0! text-left">
                        <div className="flex items-center gap-2!">
                          <FaImage className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                          <span className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                            Profile Photo <span className="text-red-500">*</span>
                          </span>
                        </div>
                        <p className="mt-1! text-[11px]! leading-relaxed text-[#012454]/70">
                          Clear front-facing photo (JPG, PNG, WebP — max 5MB).
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-2!">
                      <label
                        htmlFor="profile-upload"
                        className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! font-['Lexend',sans-serif]! font-bold! leading-[1.5]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! px-[18px]! py-[10px]! text-[14px]! rounded-[10px]! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! cursor-pointer"
                      >
                        <FaCloudArrowUp className="text-xs align-[-0.125em]!" aria-hidden="true" />
                        <span>{profileImage ? "Change Photo" : "Upload Photo"}</span>
                      </label>
                      {profileImage && (
                        <span className="inline-flex items-center gap-1! text-xs font-bold text-[#07B79A]">
                          <FaCircleCheck className="align-[-0.125em]!" aria-hidden="true" />
                          <span className="truncate max-w-[180px]">{profileImage.name}</span>
                        </span>
                      )}
                    </div>

                    <input
                      id="profile-upload"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleProfileImageChange}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 gap-6! sm:grid-cols-2">
                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaUser className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        First Name <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. Abdullah"
                      value={values.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaUser className="text-xs text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. Khan"
                      value={values.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 gap-6! sm:grid-cols-2">
                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaEnvelope className="text-xs text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <input
                      type="email"
                      placeholder="tutor@example.com"
                      value={values.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaPhone className="text-xs text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <div className="flex gap-2!">
                      {/* Flag Country Dropdown (Custom Styled, No Radius) */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns();
                            setPhoneCountryOpen(!phoneCountryOpen);
                          }}
                          className="flex h-[46px] w-[110px] shrink-0 items-center gap-1.5 rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-4! text-xs font-bold text-[#012454] transition hover:border-[#07B79A]"
                        >
                          <img
                            src={selectedPhoneCountry.flag}
                            alt={selectedPhoneCountry.name}
                            className="h-4! w-5! rounded-none! object-cover"
                          />
                          <span>{selectedPhoneCountry.code}</span>
                          <FaChevronDown className="text-[10px] text-[#012454]/60 align-[-0.125em]!" aria-hidden="true" />
                        </button>

                        {phoneCountryOpen && (
                          <div className="absolute right-0 top-full z-[100] mt-1! w-64 max-h-64 overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl [scrollbar-width:thin]">
                            {countryOptions.map((c) => (
                              <button
                                key={c.name}
                                type="button"
                                onClick={() => handlePhoneCountrySelect(c)}
                                className={`flex w-full items-center gap-2.5 px-4! py-2! text-left text-xs font-medium text-[#012454] hover:bg-[#07B79A]/10 ${selectedPhoneCountry.name === c.name ? "bg-[#07B79A]/15 font-bold" : ""
                                  }`}
                              >
                                <img
                                  src={c.flag}
                                  alt={c.name}
                                  className="h-3.5! w-5! rounded-none! object-cover"
                                />
                                <span className="flex-1 truncate">{c.name}</span>
                                <span className="font-bold text-[#07B79A]">{c.code}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Phone input */}
                      <input
                        type="tel"
                        placeholder={phonePatterns[selectedPhoneCountry.code]?.placeholder || "12345678"}
                        value={values.phone}
                        maxLength={phonePatterns[selectedPhoneCountry.code]?.maxLength || 12}
                        onChange={(e) => handleChange("phone", e.target.value.replace(/\D/g, ""))}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Country & City */}
                <div className="grid grid-cols-1 gap-6! sm:grid-cols-2">

                  {/* Custom Styled Country Dropdown (No Radius) */}
                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaGlobe className="text-xs text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Country of Residence <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          closeAllDropdowns();
                          setCountryOpen(!countryOpen);
                        }}
                        className="flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-6! text-sm text-left text-[#012454] transition hover:border-[#07B79A]"
                      >
                        <span className="flex items-center gap-2.5">
                          {activeCountry?.flag && (
                            <img
                              src={activeCountry.flag}
                              alt="flag"
                              className="h-4! w-5! rounded-none! object-cover"
                            />
                          )}
                          <span className={values.country ? "font-semibold text-[#012454]" : "text-slate-400"}>
                            {values.country || "Select your country"}
                          </span>
                        </span>
                        <FaChevronDown className={`text-xs text-[#012454]/60 transition-transform ${countryOpen ? "rotate-180" : ""} align-[-0.125em]!`} aria-hidden="true" />
                      </button>

                      {countryOpen && (
                        <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                          {countryOptions.map((c) => (
                            <button
                              key={c.name}
                              type="button"
                              onClick={() => handleCountrySelect(c)}
                              className={`flex w-full items-center gap-4! px-6! py-2.5 text-left text-sm text-[#012454] hover:bg-[#07B79A]/10 ${values.country === c.name ? "bg-[#07B79A]/15 font-bold" : ""
                                }`}
                            >
                              <img
                                src={c.flag}
                                alt={c.name}
                                className="h-4! w-5! rounded-none! object-cover"
                              />
                              <span className="font-semibold text-[#012454]">{c.name}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaLocationDot className="text-xs text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        City <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. London / Toronto / Dubai"
                      value={values.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Nationality (Custom Styled Dropdown) & Gender */}
                <div className="grid grid-cols-1 gap-6! sm:grid-cols-2">

                  {/* Custom Nationality Dropdown */}
                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaFlag className="text-xs text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Nationality <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          closeAllDropdowns();
                          setNationalityOpen(!nationalityOpen);
                        }}
                        className="flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-6! text-sm text-left text-[#012454] transition hover:border-[#07B79A]"
                      >
                        <span className={values.nationality ? "font-semibold text-[#012454]" : "text-slate-400"}>
                          {values.nationality || "Select nationality"}
                        </span>
                        <FaChevronDown className={`text-xs text-[#012454]/60 transition-transform ${nationalityOpen ? "rotate-180" : ""} align-[-0.125em]!`} aria-hidden="true" />
                      </button>

                      {nationalityOpen && (
                        <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                          {nationalityOptions.map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => {
                                handleChange("nationality", n);
                                setNationalityOpen(false);
                              }}
                              className={`flex w-full items-center px-6! py-2.5 text-left text-sm text-[#012454] hover:bg-[#07B79A]/10 ${values.nationality === n ? "bg-[#07B79A]/15 font-bold" : ""
                                }`}
                            >
                              <span>{n}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaVenusMars className="text-xs text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Gender <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-3 gap-2!">
                      {genderOptions.map((g) => {
                        const isSelected = values.gender === g;
                        return (
                          <button
                            key={g}
                            type="button"
                            onClick={() => handleChange("gender", g)}
                            className={`rounded-none! [border:1px_solid_#dee2e6]! px-1! py-2! md:py-3.5! text-xs! font-bold transition ${isSelected
                              ? "border-[#07B79A] bg-[#07B79A] text-white! [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!"
                              : "border-[#012454]/20 bg-white! text-[#012454] hover:bg-slate-50"
                              }`}
                          >
                            {g}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* =================================================
                STEP 2: TEACHING PROFILE & SUBJECTS
            ================================================== */}
            {step === 2 && (
              <div className="space-y-5">

                {/* Qualification & Experience (CUSTOM DROPDOWNS, NO RADIUS) */}
                <div className="grid grid-cols-1 gap-6! sm:grid-cols-2">

                  {/* Custom Qualification Dropdown */}
                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaGraduationCap className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Highest Qualification <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          closeAllDropdowns();
                          setQualificationOpen(!qualificationOpen);
                        }}
                        className="flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-6! text-sm text-left text-[#012454] transition hover:border-[#07B79A]"
                      >
                        <span className={values.qualification ? "font-semibold text-[#012454] truncate" : "text-slate-400 truncate"}>
                          {values.qualification || "Select qualification"}
                        </span>
                        <FaChevronDown className={`text-xs text-[#012454]/60 transition-transform ${qualificationOpen ? "rotate-180" : ""} align-[-0.125em]!`} aria-hidden="true" />
                      </button>

                      {qualificationOpen && (
                        <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                          {qualificationOptions.map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => {
                                handleChange("qualification", q);
                                setQualificationOpen(false);
                              }}
                              className={`flex w-full items-center px-6! py-2.5 text-left text-sm text-[#012454] hover:bg-[#07B79A]/10 ${values.qualification === q ? "bg-[#07B79A]/15 font-bold" : ""
                                }`}
                            >
                              <span>{q}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Custom Experience Dropdown */}
                  <div>
                    <div className="mb-2! flex items-center gap-2!">
                      <FaBriefcase className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                        Years of Teaching Experience <span className="text-red-500">*</span>
                      </label>
                    </div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          closeAllDropdowns();
                          setExperienceOpen(!experienceOpen);
                        }}
                        className="flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-6! text-sm text-left text-[#012454] transition hover:border-[#07B79A]"
                      >
                        <span className={values.experienceYears ? "font-semibold text-[#012454]" : "text-slate-400"}>
                          {values.experienceYears || "Select experience level"}
                        </span>
                        <FaChevronDown className={`text-xs text-[#012454]/60 transition-transform ${experienceOpen ? "rotate-180" : ""} align-[-0.125em]!`} aria-hidden="true" />
                      </button>

                      {experienceOpen && (
                        <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                          {experienceOptions.map((exp) => (
                            <button
                              key={exp}
                              type="button"
                              onClick={() => {
                                handleChange("experienceYears", exp);
                                setExperienceOpen(false);
                              }}
                              className={`flex w-full items-center px-6! py-2.5 text-left text-sm text-[#012454] hover:bg-[#07B79A]/10 ${values.experienceYears === exp ? "bg-[#07B79A]/15 font-bold" : ""
                                }`}
                            >
                              <span>{exp}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subject Selector (NO RADIUS) */}
                <div className="rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-[#F4F7FC] p-6! sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2! pb-4! border-b border-[#012454]/10">
                    <div className="flex items-center gap-2! text-left">
                      <FaBookOpen className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      <div>
                        <span className="block text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                          Subjects You Teach <span className="text-red-500">*</span>
                        </span>
                        <p className="text-[11px] text-[#012454]/70">
                          Select all subjects you are qualified to teach.
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-white! bg-[#07B79A] px-4! py-1! rounded-none! w-fit">
                      {values.subjects.length} Selected
                    </span>
                  </div>

                  {/* Active Selected Tags */}
                  {values.subjects.length > 0 && (
                    <div className="mt-4! flex flex-wrap! gap-2!">
                      {values.subjects.map((sub) => (
                        <span
                          key={sub}
                          className="inline-flex items-center gap-1.5 rounded-none! bg-[#012454] px-4! py-1.5 text-xs font-bold text-white! [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!"
                        >
                          <span>{sub}</span>
                          <button
                            type="button"
                            onClick={() => removeSubject(sub)}
                            className="h-4 w-4 rounded-none! bg-[#07B79A] text-white! hover:bg-red-500 flex items-center justify-center text-[10px]"
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Search with Vertically Centered Icon */}
                  <div className="mt-4!">
                    <div className="relative mb-2.5">
                      <FaMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#012454]/60 text-xs pointer-events-none align-[-0.125em]!" aria-hidden="true" />
                      <input
                        type="text"
                        placeholder="Search subjects (e.g. Mathematics, Quran, Science)..."
                        value={subjectSearch}
                        onChange={(e) => setSubjectSearch(e.target.value)}
                        className="w-full rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! pl-10! pr-4 py-2.5 text-xs text-[#012454] outline-none transition focus:border-[#07B79A]"
                      />
                    </div>

                    <div className="max-h-52 overflow-y-auto pr-1 flex flex-wrap! gap-2!">
                      {filteredSubjects.map((sub) => {
                        const isSelected = values.subjects.includes(sub);
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => handleSubjectToggle(sub)}
                            className={`rounded-none! [border:1px_solid_#dee2e6]! px-4! py-1.5 text-xs font-semibold transition-all ${isSelected
                              ? "border-[#07B79A] bg-[#07B79A] text-white! [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!"
                              : "border-[#012454]/20 bg-white! text-[#012454] hover:border-[#07B79A]"
                              }`}
                          >
                            {isSelected ? <FaCheck className="mr-1 text-[10px] align-[-0.125em]!" aria-hidden="true" /> : <FaPlus className="mr-1 text-[10px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />}
                            {sub}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* =================================================
                STEP 3: TEACHING BACKGROUND & BIO
            ================================================== */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <div className="mb-1.5 flex items-center gap-2!">
                    <FaChalkboardUser className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                    <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                      Detailed Teaching Experience <span className="text-red-500">*</span>
                    </label>
                  </div>
                  <p className="mb-2! text-[11px] text-[#012454]/70">
                    Mention schools, institutions, online platforms, or private tutoring history.
                  </p>
                  <textarea
                    rows={3}
                    placeholder="e.g. 5+ years teaching GCSE and A-Level Mathematics online..."
                    value={values.experienceDetails}
                    onChange={(e) => handleChange("experienceDetails", e.target.value)}
                    className={`${inputClass} leading-relaxed`}
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center gap-2!">
                    <FaIdCard className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                    <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                      Student Profile Introduction / Bio <span className="text-red-500">*</span>
                    </label>
                  </div>
                  <p className="mb-2! text-[11px] text-[#012454]/70">
                    This will be shown to students & parents on your tutor profile card.
                  </p>
                  <textarea
                    rows={3}
                    placeholder="e.g. Hello! I am a passionate and patient educator specializing in interactive learning..."
                    value={values.introduction}
                    onChange={(e) => handleChange("introduction", e.target.value)}
                    className={`${inputClass} leading-relaxed`}
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center gap-2!">
                    <FaFileLines className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                    <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                      Cover Letter / Teaching Methodology <span className="text-red-500">*</span>
                    </label>
                  </div>
                  <p className="mb-2! text-[11px] text-[#012454]/70">
                    Why do you want to join 1to1 TutorOnline and how do you adapt lessons for learners?
                  </p>
                  <textarea
                    rows={3}
                    placeholder="Share your teaching style, tools you use (whiteboards, quizzes), and student success stories..."
                    value={values.coverLetter}
                    onChange={(e) => handleChange("coverLetter", e.target.value)}
                    className={`${inputClass} leading-relaxed`}
                  />
                </div>
              </div>
            )}

            {/* =================================================
                STEP 4: AVAILABILITY & SCHEDULE
            ================================================== */}
            {step === 4 && (
              <div className="space-y-5">

                {/* Availability cards (NO RADIUS) */}
                <div>
                  <div className="mb-2! flex items-center gap-2!">
                    <FaCalendarDays className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                    <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                      Weekly Availability <span className="text-red-500">*</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-2 gap-4! sm:grid-cols-2">
                    {availabilityOptions.map((opt) => {
                      const isSelected = values.availability === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleChange("availability", opt.id)}
                          className={`flex items-center gap-2.5 rounded-none! [border:1px_solid_#dee2e6]! px-4! py-4! text-left transition-all ${isSelected
                            ? "border-[#07B79A] bg-[#07B79A] shadow-md"
                            : "border-[#012454]/20 bg-white! hover:border-[#07B79A]"
                            }`}
                        >
                          <div
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-none! [border:1px_solid_#dee2e6]! ${isSelected
                              ? "border-white! bg-white! text-[#07B79A] text-[10px]"
                              : "border-[#012454]/30 bg-white!"
                              }`}
                          >
                            {isSelected && <FaCheck className="align-[-0.125em]!" aria-hidden="true" />}
                          </div>
                          <div>
                            <p className={`text-sm font-bold ${isSelected ? "text-white!" : "text-[#012454]"}`}>{opt.label}</p>
                            <p className={`text-[11px] ${isSelected ? "text-white/80" : "text-[#012454]/70"}`}>{opt.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Preferred Time slots (NO RADIUS) */}
                <div>
                  <div className="mb-2! flex items-center gap-2!">
                    <FaClock className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                    <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                      Preferred Time of Day <span className="text-red-500">*</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-1 gap-4! sm:grid-cols-3">
                    {preferredTimeOptions.map((t) => {
                      const isSelected = values.preferredTime === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => handleChange("preferredTime", t.id)}
                          className={`flex flex-col items-center rounded-none! [border:1px_solid_#dee2e6]! p-4! text-center! transition-all ${isSelected
                            ? "border-[#07B79A] bg-[#07B79A] shadow-md"
                            : "border-[#012454]/20 bg-white! hover:border-[#07B79A]"
                            }`}
                        >
                          <t.icon className={`text-lg mb-1! align-[-0.125em]! ${isSelected ? "text-white!" : "text-[#012454]/60"}`} aria-hidden="true" />
                          <p className={`text-sm font-bold ${isSelected ? "text-white!" : "text-[#012454]"}`}>{t.label}</p>
                          <p className={`mt-0.5 text-[11px] ${isSelected ? "text-white/80" : "text-[#012454]/70"}`}>{t.time}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Timezone Dropdown (NO RADIUS) */}
                <div>
                  <div className="mb-2! flex items-center gap-2!">
                    <FaEarthAmericas className="text-[12px] text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                    <label className="text-xs! lg:text-sm! font-semibold! uppercase! tracking-wider text-[#012454] font-[DM Sans]!">
                      Your Teaching Time Zone <span className="text-red-500">*</span>
                    </label>
                  </div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        closeAllDropdowns();
                        setTimeZoneOpen(!timeZoneOpen);
                      }}
                      className="flex h-[46px] w-full items-center justify-between rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! px-6! text-sm text-left text-[#012454] transition hover:border-[#07B79A]"
                    >
                      <span className={values.teachingTimeZone ? "font-semibold text-[#012454] truncate" : "text-slate-400 truncate"}>
                        {values.teachingTimeZone || "Select your primary timezone"}
                      </span>
                      <FaChevronDown className={`text-xs text-[#012454]/60 transition-transform ${timeZoneOpen ? "rotate-180" : ""} align-[-0.125em]!`} aria-hidden="true" />
                    </button>

                    {timeZoneOpen && (
                      <div className="absolute left-0 top-full z-[100] mt-1! max-h-56 w-full overflow-y-auto rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-white! py-1! shadow-2xl">
                        {timeZoneOptions.map((tz) => (
                          <button
                            key={tz}
                            type="button"
                            onClick={() => {
                              handleChange("teachingTimeZone", tz);
                              setTimeZoneOpen(false);
                            }}
                            className={`flex w-full items-center px-6! py-2.5 text-left text-sm text-[#012454] hover:bg-[#07B79A]/10 ${values.teachingTimeZone === tz ? "bg-[#07B79A]/15 font-bold" : ""
                              }`}
                          >
                            <span>{tz}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* =================================================
                STEP 5: VERIFICATION & DOCUMENTS
            ================================================== */}
            {step === 5 && (
              <div className="space-y-5">

                {/* CV Upload Card */}
                <div className="rounded-xl [border:1px_solid_#dee2e6]! border-dashed border-[#012454]/25 bg-[#F4F7FC] p-12!">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6!">
                    <div className="flex items-center gap-6! text-left">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#012454] text-white!">
                        <FaFilePdf className="text-xl text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                      </div>
                      <div className="text-left">
                        <div className="flex items-center gap-2!">
                          <span className="text-sm! sm:text-base! font-bold! text-[#012454] font-['Inter',sans-serif]!">
                            Upload Your CV / Resume <span className="text-red-500">*</span>
                          </span>
                        </div>
                        <p className="text-xs! text-[#012454]/75! mt-0.5 text-left">
                          PDF, DOC, or DOCX up to 10MB.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-2! self-start sm:self-center">
                      <label
                        htmlFor="cv-upload"
                        className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]! cursor-pointer"
                      >
                        <FaUpload className="text-xs align-[-0.125em]!" aria-hidden="true" />
                        <span>{cvFile ? "Replace CV" : "Choose File"}</span>
                      </label>
                      {cvFile && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#07B79A]">
                          <FaCircleCheck className="align-[-0.125em]!" aria-hidden="true" />
                          <span className="truncate max-w-[200px]">{cvFile.name}</span>
                          <span className="text-[#012454]/60">({(cvFile.size / (1024 * 1024)).toFixed(2)} MB)</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="cv-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleCVChange}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Video Upload Card */}
                <div className="rounded-xl [border:1px_solid_#dee2e6]! border-dashed border-[#07B79A]/40 bg-[#F0FAF8] p-12!">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6!">
                    <div className="flex items-center gap-6! text-left">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#07B79A] text-white!">
                        <FaVideo className="text-xl align-[-0.125em]!" aria-hidden="true" />
                      </div>
                      <div className="text-left">
                        <div className="flex items-center gap-2!">
                          <span className="text-sm! sm:text-base! font-bold! text-[#012454] font-['Inter',sans-serif]!">
                            5-Minute Video Introduction <span className="text-red-500">*</span>
                          </span>
                        </div>
                        <p className="text-xs! text-[#012454]/75! mt-0.5 text-left">
                          Upload a short video explaining your teaching approach (MP4/WebM up to 100MB).
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-2! self-start sm:self-center">
                      <label
                        htmlFor="video-upload"
                        className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! cursor-pointer"
                      >
                        <FaFileVideo className="text-xs align-[-0.125em]!" aria-hidden="true" />
                        <span>{videoStatus === "done" ? "Replace Video" : "Upload Video Intro"}</span>
                      </label>
                      {videoFile && (
                        <span className="inline-flex items-center gap-1! text-xs text-[#012454] font-medium">
                          <FaCircleCheck className="text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
                          <span className="truncate max-w-[200px]">{videoFile.name}</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="video-upload"
                      type="file"
                      accept="video/*"
                      onChange={handleVideoChange}
                      className="hidden"
                    />
                  </div>

                  {/* Video Upload Progress / Status */}
                  {videoStatus === "uploading" && (
                    <div className="mt-4! rounded-none! bg-white! p-4! [border:1px_solid_#dee2e6]! border-[#012454]/15">
                      <div className="flex items-center justify-between text-xs font-bold text-[#012454] mb-1!">
                        <span>Uploading video...</span>
                        <span className="text-[#07B79A]">{videoProgress}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200">
                        <div
                          className="h-full bg-[#07B79A] transition-all duration-300"
                          style={{ width: `${videoProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {videoStatus === "done" && videoUrl && (
                    <div className="mt-4! inline-flex items-center gap-1.5 rounded-none! bg-white! [border:1px_solid_#dee2e6]! border-[#07B79A] px-4! py-1.5 text-xs font-bold text-[#07B79A]">
                      <FaCircleCheck className="text-emerald-600 align-[-0.125em]!" aria-hidden="true" />
                      <span>Video uploaded successfully!</span>
                    </div>
                  )}
                </div>

                {/* Terms Agreement - Clean spacing & alignment */}
                <div className="rounded-none! [border:1px_solid_#dee2e6]! border-[#012454]/20 bg-[#F4F7FC] p-6!">
                  <label className="flex items-center gap-4! cursor-pointer text-left">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="h-4! w-4! shrink-0 rounded-none! border-[#012454]/30 text-[#07B79A] focus:ring-[#07B79A]"
                    />
                    <span className="text-xs! sm:text-sm! leading-relaxed text-[#012454] font-medium">
                      I confirm that all provided information is accurate and true. I agree to abide by 1to1 TutorOnline's Educator Code of Conduct and teaching standards.
                    </span>
                  </label>
                </div>

              </div>
            )}

            {/* ===================================================
                NAVIGATION FOOTER BUTTONS
            ==================================================== */}
            <div className="mt-8 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-6! border-t border-[#012454]/10 pt-12! min-w-0!">
              <div>
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto"
                  >
                    <FaChevronLeft className="text-xs align-[-0.125em]!" aria-hidden="true" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <div className="text-xs font-bold text-[#012454]/60 py-2!">
                    Step 1 of {TOTAL_STEPS}
                  </div>
                )}
              </div>

              <div>
                {step < TOTAL_STEPS ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={emailChecking}
                    className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto disabled:opacity-50"
                  >
                    {emailChecking && step === 1 ? (
                      <>
                        <FaCircleNotch className="text-sm animate-[spin_2s_linear_infinite] align-[-0.125em]!" aria-hidden="true" />
                        <span>Checking...</span>
                      </>
                    ) : (
                      <>
                        <span>Continue</span>
                        <FaArrowRight className="text-xs align-[-0.125em]!" aria-hidden="true" />
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading || videoStatus === "uploading"}
                    className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <FaCircleNotch className="text-sm animate-[spin_2s_linear_infinite] align-[-0.125em]!" aria-hidden="true" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <FaPaperPlane className="text-xs align-[-0.125em]!" aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Security Guarantee note */}
            <div className="mt-12! flex items-center justify-center gap-2! text-center! text-xs text-[#012454]/70">
              <FaLock className="text-[#07B79A] align-[-0.125em]!" aria-hidden="true" />
              <span>Your personal information and documents are secure and encrypted.</span>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
