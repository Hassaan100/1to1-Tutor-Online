"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import clsx from "clsx";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaClipboardList,
  FaPen,
  FaSpinner,
} from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa6";
import dynamic from "next/dynamic";
import { useCountry } from "@/context/CountryContext";

const SubjectSelect = dynamic(() => import("../utils/SubjectSelect"), {
  ssr: false,
});

interface Props {
  variant?: boolean;
  btnStyle?: string;
}

export interface PhoneCountryOption {
  key: string;
  isoCode: string;
  name: string;
  code: string;
  shortLabel: string;
  flag: string;
  placeholder: string;
  maxLength: number;
}

// Exactly the 9 countries configured in the TopBar & site routing
export const TOPBAR_PHONE_COUNTRIES: PhoneCountryOption[] = [
  {
    key: "uk",
    isoCode: "gb",
    name: "United Kingdom",
    code: "+44",
    shortLabel: "UK",
    flag: "https://flagcdn.com/w80/gb.png",
    placeholder: "7123 456789",
    maxLength: 11,
  },
  {
    key: "usa",
    isoCode: "us",
    name: "United States",
    code: "+1",
    shortLabel: "USA",
    flag: "https://flagcdn.com/w80/us.png",
    placeholder: "202 555 0123",
    maxLength: 10,
  },
  {
    key: "canada",
    isoCode: "ca",
    name: "Canada",
    code: "+1",
    shortLabel: "CA",
    flag: "https://flagcdn.com/w80/ca.png",
    placeholder: "416 555 0199",
    maxLength: 10,
  },
  {
    key: "ireland",
    isoCode: "ie",
    name: "Ireland",
    code: "+353",
    shortLabel: "IE",
    flag: "https://flagcdn.com/w80/ie.png",
    placeholder: "85 123 4567",
    maxLength: 10,
  },
  {
    key: "uae",
    isoCode: "ae",
    name: "United Arab Emirates",
    code: "+971",
    shortLabel: "UAE",
    flag: "https://flagcdn.com/w80/ae.png",
    placeholder: "50 123 4567",
    maxLength: 10,
  },
  {
    key: "ksa",
    isoCode: "sa",
    name: "Saudi Arabia",
    code: "+966",
    shortLabel: "KSA",
    flag: "https://flagcdn.com/w80/sa.png",
    placeholder: "50 123 4567",
    maxLength: 10,
  },
  {
    key: "australia",
    isoCode: "au",
    name: "Australia",
    code: "+61",
    shortLabel: "AU",
    flag: "https://flagcdn.com/w80/au.png",
    placeholder: "412 345 678",
    maxLength: 10,
  },
  {
    key: "qatar",
    isoCode: "qa",
    name: "Qatar",
    code: "+974",
    shortLabel: "QA",
    flag: "https://flagcdn.com/w80/qa.png",
    placeholder: "3312 3456",
    maxLength: 9,
  },
  {
    key: "new-zealand",
    isoCode: "nz",
    name: "New Zealand",
    code: "+64",
    shortLabel: "NZ",
    flag: "https://flagcdn.com/w80/nz.png",
    placeholder: "21 123 4567",
    maxLength: 10,
  },
];

const ContactForm = ({ variant, btnStyle }: Props) => {
  const { activeCountry } = useCountry();
  const formRef = useRef<HTMLFormElement>(null);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(false);
  const [errorField, setErrorField] = useState<string | null>(null);
  const [phoneCountryOpen, setPhoneCountryOpen] = useState(false);

  // Initialize selected phone country from active TopBar country
  const [selectedCountry, setSelectedCountry] = useState<PhoneCountryOption>(
    () => {
      const activeCode = activeCountry?.code?.toLowerCase();
      const match = TOPBAR_PHONE_COUNTRIES.find(
        (c) => c.isoCode === activeCode || c.key === activeCode
      );
      return match || TOPBAR_PHONE_COUNTRIES[0]!;
    }
  );

  // Sync when active country changes from the TopBar
  useEffect(() => {
    if (activeCountry?.code) {
      const activeCode = activeCountry.code.toLowerCase();
      const match = TOPBAR_PHONE_COUNTRIES.find(
        (c) => c.isoCode === activeCode || c.key === activeCode
      );
      if (match) {
        setSelectedCountry(match);
      }
    }
  }, [activeCountry?.code]);

  // Close country dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setPhoneCountryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    number: "",
    subject: "",
    message: "",
    agreeToTerms: false,
  });

  // Focus the invalid field if one was returned
  useEffect(() => {
    if (errorField && formRef.current) {
      const input = formRef.current.querySelector<
        HTMLInputElement | HTMLTextAreaElement
      >(`[name="${errorField}"]`);

      if (input) {
        input.focus();
      }
    }
  }, [errorField]);

  const handleSubjectChange = (selectedValue: string) => {
    setFormValues((prev) => ({
      ...prev,
      subject: selectedValue,
    }));
    if (errorField === "subject") {
      setErrorField(null);
    }
  };

  const validate = (): boolean => {
    if (!formValues.name.trim()) {
      setErrorField("name");
      toast.error("Please enter your name.");
      return false;
    }
    if (formValues.name.trim().length < 2) {
      setErrorField("name");
      toast.error("Name must be at least 2 characters long.");
      return false;
    }

    if (!formValues.email.trim()) {
      setErrorField("email");
      toast.error("Please enter your email address.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formValues.email.trim())) {
      setErrorField("email");
      toast.error("Please enter a valid email address.");
      return false;
    }

    if (!formValues.number.trim()) {
      setErrorField("number");
      toast.error("Please enter your phone number.");
      return false;
    }

    if (!formValues.subject.trim()) {
      setErrorField("subject");
      toast.error("Please select a subject.");
      return false;
    }

    if (!formValues.message.trim()) {
      setErrorField("message");
      toast.error("Please enter your message.");
      return false;
    }
    if (formValues.message.trim().length < 10) {
      setErrorField("message");
      toast.error("Message must be at least 10 characters long.");
      return false;
    }

    if (!formValues.agreeToTerms) {
      setErrorField("agreeToTerms");
      toast.error("Please agree that your data is collected and stored.");
      return false;
    }

    setErrorField(null);
    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formValues,
          countryCode: selectedCountry.code,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        const errorMsg =
          data.message || "Failed to send message. Please try again.";
        setErrorField(data.field || null);
        toast.error(errorMsg);
        return;
      }

      toast.success(
        data.message || "Thank you! Your message has been sent successfully."
      );

      window.localStorage.setItem("groomers-contact-submitted", "true");

      setFormValues({
        name: "",
        email: "",
        number: "",
        subject: "",
        message: "",
        agreeToTerms: false,
      });

      if (formRef.current) {
        formRef.current.reset();
      }
    } catch (err) {
      console.error("Contact Form Submission Error:", err);
      toast.error(
        "Something went wrong. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="region"
      aria-labelledby={
        variant ? "blog-contact-form-heading" : "contact-form-heading"
      }
    >
      <h2
        id={variant ? "blog-contact-form-heading" : "contact-form-heading"}
        className="sr-only"
      >
        {variant ? "Blog Contact Form" : "Contact Form"}
      </h2>

      <form
        ref={formRef}
        className={variant ? "blog_details-form" : "contact-form"}
        onSubmit={handleSubmit}
        noValidate
        aria-describedby={
          variant
            ? "blog-contact-form-description"
            : "contact-form-description"
        }
      >
        <div
          id={
            variant
              ? "blog-contact-form-description"
              : "contact-form-description"
          }
          className="sr-only"
        >
          Fill out this form to send us a message. All fields are required.
        </div>

        <input type="hidden" name="subject" value={formValues.subject} />
        <input
          type="hidden"
          name="phoneCountryCode"
          value={selectedCountry.code}
        />

        <div className="flex flex-wrap">
          {/* Name */}
          <div className="w-full sm:w-1/2">
            <div
              className={
                variant ? "blog_details-form-input" : "contact-form-input"
              }
            >
              <input
                type="text"
                placeholder="Your Name"
                name="name"
                id="name"
                value={formValues.name}
                aria-label="Full Name"
                aria-required="true"
                aria-invalid={errorField === "name"}
                disabled={loading}
                onChange={(e) => {
                  setFormValues((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }));
                  if (errorField === "name") setErrorField(null);
                }}
                required
              />

              <span className="inner-icon">
                <FaUser
                  className="text-[var(--clr-theme-secondary)]!"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="w-full sm:w-1/2">
            <div
              className={
                variant ? "blog_details-form-input" : "contact-form-input"
              }
            >
              <input
                type="email"
                placeholder="Email Address"
                name="email"
                id="email"
                value={formValues.email}
                aria-label="Email Address"
                aria-required="true"
                aria-invalid={errorField === "email"}
                disabled={loading}
                onChange={(e) => {
                  setFormValues((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }));
                  if (errorField === "email") setErrorField(null);
                }}
                required
              />

              <span className="inner-icon">
                <FaEnvelope
                  className="text-[var(--clr-theme-secondary)]!"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>

          {/* Phone with 9 Country Flag Selector */}
          <div className="w-full sm:w-1/2">
            <div
              ref={countryDropdownRef}
              className={clsx(
                variant ? "blog_details-form-input" : "contact-form-input",
                "relative flex items-center border-b border-[rgba(4,0,23,0.14)] transition-colors focus-within:border-[var(--clr-theme-secondary)] hover:border-[var(--clr-theme-secondary)]"
              )}
            >
              {/* Phone Icon */}
              <span className="inner-icon pointer-events-none">
                <FaPhoneAlt
                  className="text-[var(--clr-theme-secondary)]!"
                  aria-hidden="true"
                />
              </span>

              {/* Country Code Selector Trigger */}
              <div className="relative pl-[28px] shrink-0">
                <button
                  type="button"
                  aria-label="Choose country code"
                  aria-expanded={phoneCountryOpen}
                  disabled={loading}
                  onClick={() => setPhoneCountryOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-slate-100 transition-colors cursor-pointer text-sm font-semibold text-[#040017]/80 focus:outline-none"
                >
                  <img
                    src={selectedCountry.flag}
                    alt={selectedCountry.name}
                    className="h-3.5 w-5 object-cover rounded-[2px] shrink-0"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-[#040017]/85">
                    {selectedCountry.code}
                  </span>
                  <FaChevronDown
                    className={clsx(
                      "text-[9px] text-slate-500 transition-transform duration-200",
                      phoneCountryOpen && "rotate-180"
                    )}
                  />
                </button>

                {/* Country Code Popover (9 TopBar Countries) */}
                {phoneCountryOpen && (
                  <div
                    className="absolute left-0 top-full z-[1000] mt-1 w-64 max-h-64 overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-2xl [scrollbar-width:thin]"
                    role="menu"
                  >
                    {TOPBAR_PHONE_COUNTRIES.map((c) => {
                      const isSelected = c.key === selectedCountry.key;
                      return (
                        <button
                          key={c.key}
                          type="button"
                          onClick={() => {
                            setSelectedCountry(c);
                            setPhoneCountryOpen(false);
                            if (errorField === "number") setErrorField(null);
                          }}
                          className={clsx(
                            "flex w-full items-center justify-between px-3 py-2 text-xs transition-colors cursor-pointer text-left",
                            isSelected
                              ? "bg-[rgba(7,183,154,0.12)] text-[#07B79A] font-bold"
                              : "text-slate-700 hover:bg-slate-50 font-medium"
                          )}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={c.flag}
                              alt={c.name}
                              className="h-3.5 w-5 rounded-[2px] object-cover shrink-0"
                            />
                            <span className="truncate">{c.name}</span>
                          </div>
                          <span className="font-bold shrink-0 ml-2 text-[#07B79A]">
                            {c.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Phone Input */}
              <input
                type="tel"
                placeholder={selectedCountry.placeholder || "Your Number"}
                name="number"
                id="number"
                value={formValues.number}
                aria-label="Phone Number"
                aria-required="true"
                aria-invalid={errorField === "number"}
                disabled={loading}
                maxLength={selectedCountry.maxLength || 15}
                className="!border-none !border-b-0 !pl-2.5 focus:!outline-none !shadow-none"
                style={{ borderBottom: "none" }}
                onChange={(e) => {
                  setFormValues((prev) => ({
                    ...prev,
                    number: e.target.value,
                  }));
                  if (errorField === "number") setErrorField(null);
                }}
                required
              />
            </div>
          </div>

          {/* Subject */}
          <div className="w-full sm:w-1/2">
            <div
              className={
                variant
                  ? "blog_details-form-input blog_details-form-input-select"
                  : "contact-form-input"
              }
            >
              <span className="inner-icon">
                <FaClipboardList
                  className="text-[var(--clr-theme-secondary)]!"
                  aria-hidden="true"
                />
              </span>

              <SubjectSelect
                value={formValues.subject}
                onChange={handleSubjectChange}
                variant={false}
              />
            </div>
          </div>

          {/* Message */}
          <div className="w-full">
            <div
              className={
                variant
                  ? "blog_details-form-input mb-50 blog_details-form-textarea"
                  : "contact-form-input mb-50 contact-form-textarea"
              }
            >
              <textarea
                name="message"
                id="message"
                cols={30}
                rows={10}
                placeholder="Feel free to get in touch!"
                value={formValues.message}
                aria-label="Message"
                aria-required="true"
                aria-invalid={errorField === "message"}
                disabled={loading}
                onChange={(e) => {
                  setFormValues((prev) => ({
                    ...prev,
                    message: e.target.value,
                  }));
                  if (errorField === "message") setErrorField(null);
                }}
                required
              />

              <span className="inner-icon">
                <FaPen
                  className="text-[var(--clr-theme-secondary)]!"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>

          {/* Submit and Terms */}
          <div className="w-full">
            <div
              className={
                variant ? "blog_details-form-submit" : "contact-form-submit"
              }
            >
              <div
                className={
                  variant ? "blog_details-form-btn" : "contact-form-btn"
                }
              >
                <button
                  type="submit"
                  className={clsx(
                    `btn-secondary ${
                      variant ? "blog_details-btn" : "contact-btn"
                    } ${btnStyle || ""}`,
                    {
                      "is-pending": loading,
                    }
                  )}
                  aria-label="Send contact message"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      Sending{" "}
                      <FaSpinner
                        className="ml-2 inline-block animate-spin text-secondary"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </div>

              <div
                className={
                  variant
                    ? "blog_details-form-condition"
                    : "contact-form-condition"
                }
              >
                <label className="condition_label">
                  I agree that my data is collected and stored.
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    value="true"
                    checked={formValues.agreeToTerms}
                    aria-required="true"
                    disabled={loading}
                    onChange={(e) => {
                      setFormValues((prev) => ({
                        ...prev,
                        agreeToTerms: e.target.checked,
                      }));
                      if (errorField === "agreeToTerms") setErrorField(null);
                    }}
                  />
                  <span className="check_mark"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
