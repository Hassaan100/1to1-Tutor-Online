"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCustomContext } from "@/context/context";
import AdmissionForm from "@/components/form/AdmissionForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const AssessmentModal = () => {
  const { isAssessmentModalOpen, closeAssessmentModal } = useCustomContext();

  return (
    <Dialog
      open={isAssessmentModalOpen}
      onOpenChange={(open) => {
        if (!open) {
          closeAssessmentModal();
        }
      }}
    >
      <AnimatePresence>
        {isAssessmentModalOpen && (
          <DialogContent className="max-w-2xl p-0 overflow-hidden border border-slate-100/80 shadow-2xl">
            {/* Top decorative accent bar with animated gradient shimmer */}
            <div className="relative h-2 w-full overflow-hidden bg-gradient-to-r from-[#108E85] via-[#07B79A] to-[#10386D]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                  ease: "linear",
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-1/2"
              />
            </div>

            {/* Header Section */}
            <div className="relative px-5 pt-6 pb-4 sm:px-8 sm:pt-7 sm:pb-5 border-b border-slate-100 bg-gradient-to-b from-slate-50/90 to-white">
              {/* Animated Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#108E85]/10 px-3 py-1 mb-2.5"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--clr-theme-secondary)] animate-ping" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--clr-theme-secondary)]">
                  Start Your Journey
                </span>
              </motion.div>

              <DialogHeader>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <DialogTitle className="text-2xl sm:text-3xl font-extrabold text-[#10386D] ff-heading mb-1.5 leading-tight">
                    Free Learning{" "}
                    <span className="text-[var(--clr-theme-secondary)]">
                      Assessment
                    </span>
                  </DialogTitle>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <DialogDescription className="text-sm sm:text-[15px] text-slate-500 font-medium max-w-lg leading-relaxed">
                    Fill out the form below and our subject specialists will arrange your complimentary 1-on-1 assessment and trial session.
                  </DialogDescription>
                </motion.div>
              </DialogHeader>
            </div>

            {/* Form Body - Scrollable with smooth Framer Motion reveal */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="px-5 py-6 sm:px-8 sm:py-7 max-h-[calc(85vh-140px)] sm:max-h-[calc(88vh-160px)] overflow-y-auto [scrollbar-color:#108E85_#f1f5f9] [scrollbar-width:thin]"
            >
              <AdmissionForm />
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
};

export default AssessmentModal;
