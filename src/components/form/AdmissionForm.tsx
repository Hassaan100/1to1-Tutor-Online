"use client";
import { useEffect, useRef, useState } from "react";
import { useActionState } from "react";
import { toast } from "react-toastify";
import clsx from "clsx";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

import { admissionFormAction, FormResult } from "@/actions/formActions";

interface Props {
  variant?: boolean;
}

const initialState: FormResult = {
  success: false,
  message: "",
  field: undefined,
};

const ALERT_DURATION = 4000;

const AdmissionForm = ({ variant }: Props) => {
  const [state, formAction, pending] = useActionState(
    admissionFormAction,
    initialState,
  );

  const formRef = useRef<HTMLFormElement>(null);

  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    dateOfBirth: "",
    academicQualifications: "",
  });

  useEffect(() => {
    if (state.data) {
      setFormValues((prev) => ({ ...prev, ...state.data }));
    }
  }, [state._id]);

  useEffect(() => {
    if (state.success && !state.field && formRef.current) {
      formRef.current.reset();
      setFormValues({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        streetAddress: "",
        city: "",
        state: "",
        zipCode: "",
        dateOfBirth: "",
        academicQualifications: "",
      });
    }
  }, [state._id]);

  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    if (state.message) {
      setAlertMessage(state.message);

      const timer = setTimeout(() => {
        setAlertMessage("");
      }, ALERT_DURATION);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [state._id]);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message, { autoClose: ALERT_DURATION });
      } else {
        toast.error(state.message, { autoClose: ALERT_DURATION });
      }
    }
  }, [state._id]);

  useEffect(() => {
    if (state.field) {
      const input = formRef.current?.querySelector<
        HTMLInputElement | HTMLTextAreaElement
      >(`[name="${state.field}"]`);
      if (input) {
        input.focus();
      }
    }
  }, [state._id]);

  // Utility classes for the inputs
  const inputWrapperClasses = "relative group";
  const iconClasses = "absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400 group-focus-within:text-[#108E85] transition-colors duration-300";
  const inputClasses = "bg-slate-50 border border-slate-200 text-slate-700 text-[15px] rounded-xl focus:ring-4 focus:ring-[#108E85]/10 focus:border-[#108E85] block w-full pl-11 pr-4 py-3.5 placeholder-slate-400 font-medium transition-all outline-none";
  const errorInputClasses = "border-red-400 focus:border-red-500 focus:ring-red-500/10 bg-red-50 text-red-900";

  return (
    <div role="region" aria-labelledby="admission-form-heading">
      <h2 id="admission-form-heading" className="visually-hidden">
        Admission Application Form
      </h2>

      <form
        ref={formRef}
        action={formAction}
        aria-describedby="admission-form-description"
        className="space-y-4"
      >
        <div id="admission-form-description" className="visually-hidden">
          Fill out this admission application form. All fields are required.
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-user"></i>
            </div>
            <label htmlFor="firstName" className="visually-hidden">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formValues.firstName}
              placeholder="First Name"
              aria-label="First Name"
              aria-required="true"
              aria-invalid={state.field === "firstName"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "firstName" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, firstName: e.target.value }))}
              required
            />
          </div>

          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-user"></i>
            </div>
            <label htmlFor="lastName" className="visually-hidden">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formValues.lastName}
              placeholder="Last Name"
              aria-label="Last Name"
              aria-required="true"
              aria-invalid={state.field === "lastName"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "lastName" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, lastName: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-envelope"></i>
            </div>
            <label htmlFor="email" className="visually-hidden">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formValues.email}
              placeholder="Email Address"
              aria-label="Email Address"
              aria-required="true"
              aria-invalid={state.field === "email"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "email" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>

          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-phone"></i>
            </div>
            <label htmlFor="phone" className="visually-hidden">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formValues.phone}
              placeholder="Phone Number"
              aria-label="Phone Number"
              aria-required="true"
              aria-invalid={state.field === "phone"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "phone" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, phone: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-location-dot"></i>
            </div>
            <label htmlFor="streetAddress" className="visually-hidden">Street Address</label>
            <input
              type="text"
              id="streetAddress"
              name="streetAddress"
              value={formValues.streetAddress}
              placeholder="Street Address"
              aria-label="Street Address"
              aria-required="true"
              aria-invalid={state.field === "streetAddress"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "streetAddress" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, streetAddress: e.target.value }))}
              required
            />
          </div>

          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-building"></i>
            </div>
            <label htmlFor="city" className="visually-hidden">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formValues.city}
              placeholder="City"
              aria-label="City"
              aria-required="true"
              aria-invalid={state.field === "city"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "city" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, city: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-map"></i>
            </div>
            <label htmlFor="state" className="visually-hidden">State</label>
            <input
              type="text"
              id="state"
              name="state"
              value={formValues.state}
              placeholder="State"
              aria-label="State"
              aria-required="true"
              aria-invalid={state.field === "state"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "state" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, state: e.target.value }))}
              required
            />
          </div>

          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-hashtag"></i>
            </div>
            <label htmlFor="zipCode" className="visually-hidden">Zip Code</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formValues.zipCode}
              placeholder="Zip Code"
              aria-label="Zip Code"
              aria-required="true"
              aria-invalid={state.field === "zipCode"}
              disabled={pending}
              className={clsx(inputClasses, { [errorInputClasses]: state.field === "zipCode" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, zipCode: e.target.value }))}
              required
            />
          </div>

          <div className={inputWrapperClasses}>
            <div className={iconClasses}>
              <i className="fa-light fa-calendar"></i>
            </div>
            <label htmlFor="dateOfBirth" className="visually-hidden">Date of Birth</label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formValues.dateOfBirth}
              aria-label="Date of Birth"
              aria-required="true"
              aria-invalid={state.field === "dateOfBirth"}
              disabled={pending}
              className={clsx(inputClasses, "text-slate-500", { [errorInputClasses]: state.field === "dateOfBirth" })}
              onChange={(e) => setFormValues(prev => ({ ...prev, dateOfBirth: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className={inputWrapperClasses}>
          <div className="absolute top-4 left-0 flex items-start pl-4 pointer-events-none text-slate-400 group-focus-within:text-[#108E85] transition-colors duration-300">
            <i className="fa-light fa-graduation-cap pt-1"></i>
          </div>
          <label htmlFor="academicQualifications" className="visually-hidden">Academic Qualifications</label>
          <textarea
            id="academicQualifications"
            name="academicQualifications"
            value={formValues.academicQualifications}
            placeholder="Academic Qualifications (e.g., Highest degree, major)"
            aria-label="Academic Qualifications"
            aria-required="true"
            aria-invalid={state.field === "academicQualifications"}
            disabled={pending}
            className={clsx(inputClasses, "min-h-[120px] resize-y", { [errorInputClasses]: state.field === "academicQualifications" })}
            onChange={(e) => setFormValues(prev => ({ ...prev, academicQualifications: e.target.value }))}
            required
          />
        </div>

        <div className="pt-2">
          <motion.button
            type="submit"
            initial="initial"
            whileHover={!pending ? "hover" : "initial"}
            variants={{
              initial: { scale: 1 },
              hover: { scale: 1.03 },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden bg-[var(--clr-theme-primary)]! px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-[#10386D]/20 disabled:cursor-not-allowed disabled:opacity-70"
            aria-label="Submit admission application"
            disabled={pending}
          >
            {/* BEFORE */}
            <motion.span
              variants={{
                initial: {
                  scaleX: 0,
                  transformOrigin: "left",
                },
                hover: {
                  scaleX: 1,
                  transformOrigin: "left",
                },
              }}
              transition={{
                duration: 0.5,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="absolute inset-0 bg-[var(--clr-theme-secondary)]!"
            />

            {/* CONTENT */}
            <span className="relative z-10 flex items-center justify-center gap-2">
              {pending ? (
                <>
                  Submitting
                  <i
                    className="fas fa-spinner fa-spin"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <>
                  {!variant ? "Submit Application" : "Contact Us"}

                  <motion.span
                    variants={{
                      initial: { x: 0 },
                      hover: { x: 5 },
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex"
                  >
                    <FaArrowRightLong />
                  </motion.span>
                </>
              )}
            </span>
          </motion.button>
        </div>

        {alertMessage && (
          <div
            className={clsx(
              `alert alert-${state.success ? "success" : "danger"} mt-4 rounded-xl text-sm font-medium`,
              "flex items-center p-4",
            )}
            role="alert"
            aria-live="assertive"
          >
            {state.success ? (
              <i className="fas fa-check-circle me-2 text-lg" aria-hidden="true"></i>
            ) : (
              <i className="fas fa-times-circle me-2 text-lg" aria-hidden="true"></i>
            )}
            {alertMessage}
          </div>
        )}
      </form>
    </div>
  );
};

export default AdmissionForm;
