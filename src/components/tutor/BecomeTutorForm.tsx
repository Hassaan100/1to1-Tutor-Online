"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

/* =========================================================
   CLOUDINARY CONFIG
   Apni actual values yahan daalein (ya .env.local se
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME / NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
   use karein)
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

type PhoneCountryCode = "+44" | "+1" | "+971" | "+64" | "+61" | "+974";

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
   STEP LABELS
========================================================= */

const stepLabels = [
  {
    title: "Personal Info",
    // description: "Tell us about yourself",
    icon: "fa-user",
  },
  {
    title: "Teaching Profile",
    // description: "Your teaching expertise",
    icon: "fa-chalkboard-user",
  },
  {
    title: "Experience",
    // description: "Share your background",
    icon: "fa-star",
  },
  {
    title: "Availability",
    // description: "Choose your schedule",
    icon: "fa-calendar-days",
  },
  {
    title: "Documents",
    // description: "Upload your application",
    icon: "fa-file-lines",
  },
];

/* =========================================================
   COUNTRY OPTIONS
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
   NATIONALITY OPTIONS
   Add/remove countries as required
========================================================= */

const nationalityOptions = [
  "Pakistani",
  "British",
  "American",
  "Emirati",
  "Indian",
  "Bangladeshi",
  "Australian",
  "New Zealander",
  "Qatari",
  "Canadian",
  "Other",
];

/* =========================================================
   GENDER OPTIONS
========================================================= */

const genderOptions = ["Male", "Female", "Prefer not to say"];

/* =========================================================
   SUBJECT OPTIONS
========================================================= */

const subjectOptions = [
  "Quran",
  "Quran with Tajweed",
  "Islamic Studies",
  "Arabic",
  "Urdu",
  "English",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "Programming",
  "Web Development",
  "Graphic Design",
  "Accounting",
  "Business Studies",
  "Economics",
  "History",
  "Geography",
  "Science",
  "Primary Education",
  "Other",
];

/* =========================================================
   TIME ZONES
========================================================= */

const timeZoneOptions = [
  "UTC−12:00 — Baker Island",
  "UTC−11:00 — American Samoa",
  "UTC−10:00 — Hawaii",
  "UTC−09:00 — Alaska",
  "UTC−08:00 — Pacific Time",
  "UTC−07:00 — Mountain Time",
  "UTC−06:00 — Central Time",
  "UTC−05:00 — Eastern Time",
  "UTC−04:00 — Atlantic Time",
  "UTC−03:00 — Argentina",
  "UTC−02:00 — South Georgia",
  "UTC−01:00 — Azores",
  "UTC+00:00 — London / Lisbon",
  "UTC+01:00 — Central European Time",
  "UTC+02:00 — Eastern European Time",
  "UTC+03:00 — Riyadh / Istanbul",
  "UTC+04:00 — Dubai / Abu Dhabi",
  "UTC+05:00 — Pakistan",
  "UTC+05:30 — India",
  "UTC+06:00 — Bangladesh",
  "UTC+07:00 — Bangkok",
  "UTC+08:00 — Singapore / China",
  "UTC+09:00 — Japan",
  "UTC+10:00 — Sydney",
  "UTC+12:00 — New Zealand",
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
   PREFERRED TIME
========================================================= */

const preferredTimeOptions = ["Morning", "Evening", "Night"];

/* =========================================================
   INPUT CLASS
========================================================= */

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm text-gray-800 outline-none ring-0 transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-gray-300 focus:bg-gray-50/70 focus:outline-none focus:ring-0";

/* =========================================================
   CLOUDINARY UPLOAD HELPER
   Uploads a video file directly to Cloudinary (unsigned
   preset) and resolves with the secure_url. Progress is
   reported via onProgress(0-100).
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
     SUBJECT DROPDOWN
  ======================================================== */

  const [subjectOpen, setSubjectOpen] = useState(false);

  const [subjectSearch, setSubjectSearch] = useState("");

  /* =======================================================
     PHONE COUNTRY
  ======================================================== */

  const [phoneCountryCode, setPhoneCountryCode] =
    useState<PhoneCountryCode>("+44");

  /* =======================================================
     FILES
  ======================================================== */

  const [profileImage, setProfileImage] = useState<File | null>(null);

  const [cvFile, setCvFile] = useState<File | null>(null);

  const [videoFile, setVideoFile] = useState<File | null>(null);

  /* =======================================================
     VIDEO -> CLOUDINARY STATE
     videoUrl is what actually gets sent to the backend
     (matches getString(formData, "videoUrl") in route.ts)
  ======================================================== */

  const [videoUrl, setVideoUrl] = useState<string>("");
  const [videoStatus, setVideoStatus] = useState<VideoUploadStatus>("idle");
  const [videoProgress, setVideoProgress] = useState(0);

  /* =========================================================
     FILTER SUBJECTS
  ========================================================== */

  const filteredSubjects = useMemo(() => {
    const search = subjectSearch.trim().toLowerCase();

    if (!search) {
      return subjectOptions;
    }

    return subjectOptions.filter((subject) =>
      subject.toLowerCase().includes(search),
    );
  }, [subjectSearch]);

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

    handleChange("phone", "");
  };

  /* =========================================================
     SUBJECT MULTI SELECT
  ========================================================== */

  const handleSubjectToggle = (subject: string) => {
    setValues((previous) => {
      const exists = previous.subjects.includes(subject);

      return {
        ...previous,
        subjects: exists
          ? previous.subjects.filter((item) => item !== subject)
          : [...previous.subjects, subject],
      };
    });
  };

  /* =========================================================
     REMOVE SUBJECT
  ========================================================== */

  const removeSubject = (subject: string) => {
    setValues((previous) => ({
      ...previous,
      subjects: previous.subjects.filter((item) => item !== subject),
    }));
  };

  /* =========================================================
     VALIDATE FILE
  ========================================================== */

  const validateProfileImage = (file: File) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Profile image must be JPG, PNG, or WebP.");

      return false;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error("Profile image must be smaller than 5MB.");

      return false;
    }

    return true;
  };

  /* =========================================================
     VALIDATE CV
  ========================================================== */

  const validateCV = (file: File) => {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("CV must be a PDF, DOC, or DOCX file.");

      return false;
    }

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error("CV must be smaller than 10MB.");

      return false;
    }

    return true;
  };

  /* =========================================================
     VALIDATE VIDEO
  ========================================================== */

  const validateVideo = (file: File) => {
    if (!file.type.startsWith("video/")) {
      toast.error("Please upload a valid video file.");

      return false;
    }

    const maxSize = 100 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error("Video must be smaller than 100MB.");

      return false;
    }

    return true;
  };

  /* =========================================================
     PROFILE IMAGE CHANGE
  ========================================================== */

  const handleProfileImageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (validateProfileImage(file)) {
      setProfileImage(file);
    }

    event.target.value = "";
  };

  /* =========================================================
     CV CHANGE
  ========================================================== */

  const handleCVChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (validateCV(file)) {
      setCvFile(file);
    }

    event.target.value = "";
  };

  /* =========================================================
     VIDEO CHANGE
     As soon as a valid video is picked, upload it straight
     to Cloudinary. By the time the user hits "Submit", the
     videoUrl is already available.
  ========================================================== */

  const handleVideoChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    if (!validateVideo(file)) return;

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
    } catch (error) {
      console.error("Cloudinary video upload failed:", error);

      toast.error("Video upload failed. Please try again.");

      setVideoStatus("error");
      setVideoFile(null);
    }
  };

  /* =========================================================
     VALIDATE STEP
  ========================================================== */

  const validateStep = (currentStep: number) => {
    /* =======================================================
       STEP 1
    ======================================================== */

    if (currentStep === 1) {
      const requiredFields = [
        values.firstName,
        values.lastName,
        values.email,
        values.phone,
        values.country,
        values.city,
        values.gender,
        values.nationality,
      ];

      if (requiredFields.some((value) => !value || value.trim() === "")) {
        toast.error("Please fill in all required fields before continuing.");

        return false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(values.email)) {
        toast.error("Please enter a valid email address.");

        return false;
      }

      const settings = phonePatterns[phoneCountryCode];

      if (values.phone.length !== settings.maxLength) {
        toast.error(`Please enter a valid ${phoneCountryCode} phone number.`);

        return false;
      }

      if (!profileImage) {
        toast.error("Please upload your profile image.");

        return false;
      }
    }

    /* =======================================================
       STEP 2
    ======================================================== */

    if (currentStep === 2) {
      if (values.subjects.length === 0) {
        toast.error("Please select at least one subject.");

        return false;
      }

      if (!values.qualification.trim() || !values.experienceYears.trim()) {
        toast.error("Please fill in all required teaching profile fields.");

        return false;
      }
    }

    /* =======================================================
       STEP 3
    ======================================================== */

    if (currentStep === 3) {
      if (
        !values.experienceDetails.trim() ||
        !values.introduction.trim() ||
        !values.coverLetter.trim()
      ) {
        toast.error("Please fill in all experience and cover letter fields.");

        return false;
      }
    }

    /* =======================================================
       STEP 4
    ======================================================== */

    if (currentStep === 4) {
      if (
        !values.availability ||
        !values.preferredTime ||
        !values.teachingTimeZone
      ) {
        toast.error(
          "Please select your availability, preferred time, and time zone.",
        );

        return false;
      }
    }

    /* =======================================================
       STEP 5

       IMPORTANT: we now check videoStatus / videoUrl instead
       of just videoFile, since the file itself isn't what
       gets submitted — the Cloudinary URL is.
    ======================================================== */

    if (currentStep === 5) {
      if (!cvFile) {
        toast.error("Please upload your CV.");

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
    }

    return true;
  };

  /* =========================================================
     NEXT
  ========================================================== */

  const handleNext = () => {
    if (!validateStep(step)) {
      return;
    }

    setStep((previous) => Math.min(previous + 1, TOTAL_STEPS));

    setCountryOpen(false);
    setPhoneCountryOpen(false);
    setSubjectOpen(false);
  };

  /* =========================================================
     BACK
  ========================================================== */

  const handleBack = () => {
    setStep((previous) => Math.max(previous - 1, 1));

    setCountryOpen(false);
    setPhoneCountryOpen(false);
    setSubjectOpen(false);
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
      const formData = new FormData();

      /* TEXT DATA */

      formData.append("firstName", values.firstName);

      formData.append("lastName", values.lastName);

      formData.append("email", values.email);

      formData.append("phone", values.phone);

      formData.append("phoneCountryCode", phoneCountryCode);

      formData.append("country", values.country);

      formData.append("city", values.city);

      formData.append("gender", values.gender);

      formData.append("nationality", values.nationality);

      /* SUBJECTS */

      formData.append("subjects", JSON.stringify(values.subjects));

      formData.append("qualification", values.qualification);

      formData.append("experienceYears", values.experienceYears);

      formData.append("experienceDetails", values.experienceDetails);

      formData.append("introduction", values.introduction);

      formData.append("coverLetter", values.coverLetter);

      formData.append("availability", values.availability);

      formData.append("preferredTime", values.preferredTime);

      formData.append("teachingTimeZone", values.teachingTimeZone);

      /* FILES */

      if (profileImage) {
        formData.append("profileImage", profileImage);
      }

      if (cvFile) {
        formData.append("cv", cvFile);
      }

      /* VIDEO — send the Cloudinary URL, NOT the raw file.
         Key name MUST be "videoUrl" to match route.ts:
         const videoUrl = getString(formData, "videoUrl"); */

      formData.append("videoUrl", videoUrl);

      const response = await fetch("/api/become-a-tutor", {
        method: "POST",
        body: formData,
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
              <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                  <i className="fa-solid fa-check text-2xl" />
                </div>
              </div>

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
      <div className="relative rounded-[24px] border border-gray-100 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)]">
        {/* ===================================================
            HEADER
        ==================================================== */}

        <div className="relative overflow-hidden rounded-t-[24px] bg-gray-50 px-6 py-8 text-center sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative flex flex-col items-center">
            <p className="mb-1 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
              Join Our Team
            </p>

            <div className="flex items-center justify-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                <i className="fa-solid fa-chalkboard-user text-lg" />
              </div>

              <h2 className="text-3xl font-bold leading-none text-gray-900 sm:text-4xl">
                Become a Tutor
              </h2>
            </div>

            <p className="mt-8 max-w-[680px] text-center text-sm leading-6 text-gray-500 sm:mt-7 sm:text-base">
              Share your expertise and help students learn, grow, and achieve
              their goals. Complete the application below to get started.
            </p>
          </div>
        </div>

        {/* ===================================================
            PROGRESS
        ==================================================== */}

        <div className="border-b border-gray-100 px-5 py-6 sm:px-10 sm:py-8">
          <div className="relative">
            <div className="absolute left-[32px] right-[32px] top-[25px] hidden h-[2px] bg-gray-100 sm:block">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{
                  width: `${((step - 1) / (TOTAL_STEPS - 1)) * 100}%`,
                }}
              />
            </div>

            <div className="relative grid grid-cols-5 gap-1 sm:gap-3">
              {stepLabels.map((item, index) => {
                const stepNumber = index + 1;

                const isActive = stepNumber === step;

                const isCompleted = stepNumber < step;

                return (
                  <div
                    key={item.title}
                    className="flex flex-col items-center text-center"
                  >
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
                      <i className={`fa-solid ${item.icon}`} />
                    </div>

                    <div className="mt-3">
                      <p
                        className={`
                          text-[10px]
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

                      {/* <p className="mt-1 hidden text-[11px] text-gray-400 sm:block">
                        {item.description}
                      </p> */}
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
            CONTENT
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

              {step === 5 && "Documents & Video Introduction"}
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

              {step === 5 &&
                "Upload your CV and a short video introduction so our team can get to know you better."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* =================================================
                STEP 1
            ================================================== */}

            {step === 1 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* PROFILE IMAGE */}

                <div className="md:col-span-2">
                  <FormField
                    label="Profile Image"
                    icon="fa-image"
                    required
                    helper="Upload a clear professional photo. JPG, PNG, or WebP. Maximum 5MB."
                  >
                    <div className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-gray-50/50 p-5 sm:flex-row sm:items-center">
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm">
                        {profileImage ? (
                          <img
                            src={URL.createObjectURL(profileImage)}
                            alt="Profile preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <i className="fa-solid fa-user text-3xl text-gray-300" />
                        )}
                      </div>

                      <div className="">
                        <label className="flex cursor-pointer items-center gap-5! rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                          <i className="fa-solid fa-upload text-xs" />
                          <span>
                            {profileImage
                              ? "\u00A0 Change Photo"
                              : "\u00A0 Upload Photo"}
                          </span>

                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleProfileImageChange}
                            className="hidden"
                          />
                        </label>

                        {profileImage && (
                          <p className="mt-2 text-xs text-gray-500">
                            {profileImage.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </FormField>
                </div>

                {/* FIRST NAME */}

                <FormField label="First Name" icon="fa-user" required>
                  <input
                    type="text"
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

                      {phoneCountryOpen && (
                        <div className="absolute bottom-full left-0 z-[9999] mb-2 w-[160px] rounded-xl border border-gray-200 bg-white p-1.5 shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
                          {countryOptions.map((country) => (
                            <button
                              key={country.code}
                              type="button"
                              onClick={() =>
                                handlePhoneCountrySelect(country.code)
                              }
                              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2.5 text-left text-xs text-gray-700 outline-none transition-colors hover:bg-blue-50 focus:outline-none focus:ring-0"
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

                    <input
                      required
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
                      className={inputClass}
                    />
                  </div>
                </FormField>

                {/* COUNTRY */}

                <FormField label="Country" icon="fa-globe" required>
                  <div className="relative z-[200]">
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

                    {countryOpen && (
                      <div className="absolute left-0 right-0 top-full z-[9999] mt-2 rounded-xl border border-gray-200 bg-white p-1.5 shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
                        {countryOptions.map((country) => (
                          <button
                            key={country.name}
                            type="button"
                            onClick={() => handleCountrySelect(country.name)}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-gray-700 outline-none transition-colors hover:bg-blue-50 focus:outline-none focus:ring-0"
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
                    value={values.city}
                    onChange={(event) =>
                      handleChange("city", event.target.value)
                    }
                    placeholder="Enter your city"
                    className={inputClass}
                  />
                </FormField>

                {/* GENDER */}

                <FormField label="Gender" icon="fa-venus-mars" required>
                  <div className="relative">
                    <select
                      value={values.gender}
                      onChange={(event) =>
                        handleChange("gender", event.target.value)
                      }
                      className={`${inputClass} cursor-pointer appearance-none pr-11`}
                    >
                      <option value="">Select gender</option>

                      {genderOptions.map((option) => (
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

                {/* NATIONALITY */}

                <FormField label="Nationality" icon="fa-passport" required>
                  <div className="relative">
                    <select
                      value={values.nationality}
                      onChange={(event) =>
                        handleChange("nationality", event.target.value)
                      }
                      className={`${inputClass} cursor-pointer appearance-none pr-11`}
                    >
                      <option value="">Select nationality</option>

                      {nationalityOptions.map((option) => (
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
                  helper="Select one or more subjects."
                >
                  <div className="relative z-[300]">
                    <button
                      type="button"
                      onClick={() => {
                        setSubjectOpen((value) => !value);

                        setCountryOpen(false);
                        setPhoneCountryOpen(false);
                      }}
                      className={`${inputClass} min-h-[54px] cursor-pointer text-left`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        {values.subjects.length > 0 ? (
                          values.subjects.map((subject) => (
                            <span
                              key={subject}
                              className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
                            >
                              {subject}

                              <span
                                role="button"
                                tabIndex={0}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  removeSubject(subject);
                                }}
                                onKeyDown={(event) => {
                                  if (event.key === "Enter") {
                                    event.stopPropagation();
                                    removeSubject(subject);
                                  }
                                }}
                                className="cursor-pointer text-primary/70 hover:text-primary"
                              >
                                ×
                              </span>
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400">Select subjects</span>
                        )}
                      </div>

                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                        <i className="fa-solid fa-chevron-down" />
                      </span>
                    </button>

                    {subjectOpen && (
                      <div className="absolute left-0 right-0 top-full z-[9999] mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
                        {/* SEARCH */}

                        <div className="border-b border-gray-100 p-3">
                          <div className="relative">
                            <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400" />

                            <input
                              type="text"
                              value={subjectSearch}
                              onChange={(event) =>
                                setSubjectSearch(event.target.value)
                              }
                              onClick={(event) => event.stopPropagation()}
                              placeholder="  Search subjects..."
                              className={`${inputClass} py-3 pl-9`}
                            />
                          </div>
                        </div>

                        {/* SUBJECTS */}

                        <div className="max-h-[280px] overflow-y-auto p-1.5">
                          {filteredSubjects.length > 0 ? (
                            filteredSubjects.map((subject) => {
                              const selected =
                                values.subjects.includes(subject);

                              return (
                                <button
                                  key={subject}
                                  type="button"
                                  onClick={() => handleSubjectToggle(subject)}
                                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors ${
                                    selected
                                      ? "bg-primary/10 text-primary"
                                      : "text-gray-700 hover:bg-gray-50"
                                  }`}
                                >
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                      selected
                                        ? "border-primary bg-primary text-white"
                                        : "border-gray-300 bg-white"
                                    }`}
                                  >
                                    {selected && (
                                      <i className="fa-solid fa-check text-[10px]" />
                                    )}
                                  </span>

                                  <span className="font-medium">{subject}</span>
                                </button>
                              );
                            })
                          ) : (
                            <p className="px-3 py-5 text-center text-sm text-gray-400">
                              No subjects found.
                            </p>
                          )}
                        </div>

                        {/* SELECTED COUNT */}

                        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 text-xs font-medium text-gray-500">
                          {values.subjects.length} subject
                          {values.subjects.length === 1 ? "" : "s"} selected
                        </div>
                      </div>
                    )}
                  </div>
                </FormField>

                {/* QUALIFICATION */}

                <FormField
                  label="Academic / Professional Qualification"
                  icon="fa-graduation-cap"
                  required
                >
                  <input
                    type="text"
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
                    value={values.introduction}
                    onChange={(event) =>
                      handleChange("introduction", event.target.value)
                    }
                    placeholder="Introduce yourself in a few sentences..."
                    className={`${inputClass} resize-none`}
                  />
                </FormField>

                {/* COVER LETTER */}

                <FormField
                  label="Cover Letter"
                  icon="fa-envelope-open-text"
                  required
                  helper="Tell us why you want to become a tutor and what makes you a good fit."
                >
                  <textarea
                    rows={8}
                    value={values.coverLetter}
                    onChange={(event) =>
                      handleChange("coverLetter", event.target.value)
                    }
                    placeholder="Write your cover letter here..."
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
                {/* AVAILABILITY */}

                <FormField
                  label="General Availability"
                  icon="fa-calendar-check"
                  required
                >
                  <div className="relative">
                    <select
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

                {/* PREFERRED TIME */}

                <FormField
                  label="Preferred Teaching Time"
                  icon="fa-clock"
                  required
                >
                  <div className="relative">
                    <select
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

                {/* TIME ZONE */}

                <div className="md:col-span-2">
                  <FormField
                    label="Teaching Time Zone"
                    icon="fa-earth-americas"
                    required
                    helper="Select the time zone you normally use for teaching."
                  >
                    <div className="relative">
                      <select
                        value={values.teachingTimeZone}
                        onChange={(event) =>
                          handleChange("teachingTimeZone", event.target.value)
                        }
                        className={`${inputClass} cursor-pointer appearance-none pr-11`}
                      >
                        <option value="">Select teaching time zone</option>

                        {timeZoneOptions.map((option) => (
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
                </div>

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
                        Your time zone helps us match you with suitable teaching
                        opportunities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================
                STEP 5
            ================================================== */}

            {step === 5 && (
              <div className="space-y-7">
                {/* CV */}

                <FormField
                  label="CV / Resume"
                  icon="fa-file-pdf"
                  required
                  helper="Upload your CV in PDF, DOC, or DOCX format. Maximum 10MB."
                >
                  <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 p-6 text-center transition-colors hover:border-primary/40">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <i className="fa-solid fa-file-arrow-up text-xl" />
                    </div>

                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                      <i className="fa-solid fa-upload text-xs" />

                      {cvFile ? "\u00A0 Change CV" : "\u00A0 Upload CV"}
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleCVChange}
                        className="hidden"
                      />
                    </label>

                    {cvFile && (
                      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600">
                        <i className="fa-solid fa-file text-primary" />
                        <span className="font-medium">{cvFile.name}</span>
                      </div>
                    )}
                  </div>
                </FormField>

                {/* VIDEO */}

                <FormField
                  label="5-Minute Video Introduction"
                  icon="fa-video"
                  required
                  helper="Upload a short video introduction. Maximum file size: 100MB."
                >
                  <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 p-6 text-center transition-colors hover:border-primary/40">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <i className="fa-solid fa-video text-xl" />
                    </div>

                    <h4 className="mb-1 text-sm font-bold text-gray-900">
                      Introduce yourself
                    </h4>

                    <p className="mb-4 text-xs leading-5 text-gray-400">
                      Please upload a video of around 5 minutes introducing
                      yourself, your teaching experience, and your teaching
                      approach.
                    </p>

                    <label
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity ${
                        videoStatus === "uploading"
                          ? "cursor-not-allowed bg-primary/50"
                          : "cursor-pointer bg-primary hover:opacity-90"
                      }`}
                    >
                      <i className="fa-solid fa-upload text-xs" />
                      {videoFile
                        ? "\u00A0 Change Video"
                        : "\u00A0 Upload Video"}

                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoChange}
                        disabled={videoStatus === "uploading"}
                        className="hidden"
                      />
                    </label>

                    {videoFile && (
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600">
                        <i className="fa-solid fa-video text-primary" />

                        <span className="font-medium">{videoFile.name}</span>

                        <span className="text-xs text-gray-400">
                          ({(videoFile.size / (1024 * 1024)).toFixed(1)} MB)
                        </span>
                      </div>
                    )}

                    {/* UPLOAD STATUS */}

                    {videoStatus === "uploading" && (
                      <div className="mt-4">
                        <div className="mx-auto h-1.5 w-full max-w-[280px] overflow-hidden rounded-full bg-gray-200">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-300"
                            style={{ width: `${videoProgress}%` }}
                          />
                        </div>

                        <p className="mt-2 text-xs font-medium text-gray-500">
                          Uploading video... {videoProgress}%
                        </p>
                      </div>
                    )}

                    {videoStatus === "done" && (
                      <p className="mt-3 text-xs font-semibold text-green-600">
                        <i className="fa-solid fa-circle-check mr-1" />
                        Video uploaded successfully
                      </p>
                    )}

                    {videoStatus === "error" && (
                      <p className="mt-3 text-xs font-semibold text-red-500">
                        <i className="fa-solid fa-circle-exclamation mr-1" />
                        Video upload failed. Please try again.
                      </p>
                    )}
                  </div>
                </FormField>

                {/* FINAL INFO */}

                <div className="flex gap-4 rounded-2xl border border-primary/10 bg-primary/5 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                    <i className="fa-solid fa-circle-info" />
                  </div>

                  <div>
                    <h4 className="mb-1 text-sm font-bold text-gray-900">
                      Before submitting
                    </h4>

                    <p className="text-sm leading-6 text-gray-500">
                      Please make sure your CV and video introduction are clear
                      and up to date. Our team will review your application
                      after submission.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================
                NAVIGATION
            ================================================== */}

            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-gray-100 pt-7 sm:flex-row sm:items-center sm:justify-between">
              {/* BACK */}

              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={loading}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700 outline-none transition-all hover:border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <i className="fa-solid fa-arrow-left text-xs" />
                  Back
                </button>
              ) : (
                <div />
              )}

              {/* NEXT / SUBMIT */}

              {step < TOTAL_STEPS ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={loading}
                  className="theme-btn theme-btn-medium flex h-12 items-center justify-center gap-3 !rounded-xl !px-8 outline-none focus:outline-none focus:ring-0"
                >
                  Continue
                  <i className="fa-solid fa-arrow-right text-xs" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading || videoStatus === "uploading"}
                  className="theme-btn theme-btn-medium flex h-12 items-center justify-center gap-3 !rounded-xl !px-8 outline-none focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-60"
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
      <div className="mb-2.5 flex w-full items-center gap-2">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-primary">
          <i className={`fa-solid ${icon} text-sm`} />
        </span>

        <label className="m-0 flex items-center text-sm font-semibold leading-5 text-gray-800">
          <span>{label}</span>

          {required && <span className="ml-0.5 text-primary">*</span>}
        </label>
      </div>

      {children}

      {helper && (
        <p className="mt-2 text-xs leading-5 text-gray-400">{helper}</p>
      )}
    </div>
  );
};

export default BecomeTutorForm;
