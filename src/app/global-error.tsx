"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="error-boundary-wrapper">
      <div className="flex! items-center! justify-center! min-h-[100vh]! p-6!">
        <div className="error-card p-12! text-center!">
          {/* Error Icon */}
          <div className="error-icon">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="red"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
          </div>

          {/* Status Badge */}
          <div className="status-badge">APPLICATION ERROR</div>

          {/* Error Title */}
          <h2 className="mb-4! font-bold! text-[#212529]!">Oops! Something went wrong</h2>

          {/* Error Description */}
          <p className="text-[#6c757d]! mb-6! text-[1.25rem]! font-light!">
            We encountered an unexpected error while loading this page. Don't
            worry, our team has been notified and we're working on a fix.
          </p>

          {/* Action Buttons */}
          <div className="flex! flex-col! min-[576px]:flex-row! gap-4! justify-center! mb-6!">
            <button
              onClick={() => window.location.reload()}
              className="inline-block! px-[0.75rem]! py-[0.375rem]! text-[1rem]! font-normal! leading-[1.5]! text-[#212529]! text-center! no-underline! align-middle! cursor-pointer! select-none! [border:1px_solid_transparent]! rounded-[0.375rem]! bg-transparent! [transition:color_.15s_ease-in-out,background-color_.15s_ease-in-out,border-color_.15s_ease-in-out,box-shadow_.15s_ease-in-out]! motion-reduce:[transition:none]! hover:text-inherit! hover:[border-color:currentcolor]! btn-enhanced btn-primary-enhanced"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-2!"
              >
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
                <path d="M21 3v5h-5"></path>
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
                <path d="M3 21v-5h5"></path>
              </svg>
              Refresh Page
            </button>
            <button
              onClick={
                // Attempt to recover by trying to re-render the segment
                () => reset()
              }
              className="inline-block! px-[0.75rem]! py-[0.375rem]! text-[1rem]! font-normal! leading-[1.5]! text-[#212529]! text-center! no-underline! align-middle! cursor-pointer! select-none! [border:1px_solid_transparent]! rounded-[0.375rem]! bg-transparent! [transition:color_.15s_ease-in-out,background-color_.15s_ease-in-out,border-color_.15s_ease-in-out,box-shadow_.15s_ease-in-out]! motion-reduce:[transition:none]! hover:text-inherit! hover:[border-color:currentcolor]! btn-enhanced btn-secondary-enhanced"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-2!"
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
              </svg>
              Try Again
            </button>
          </div>

          {/* Help Text */}
          <div className="mt-6! pt-4! [border-top:1px_solid_#dee2e6]!">
            <small className="text-[#6c757d]!">
              If this problem persists, please contact our support team with the
              error details above.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
