const PageLoader = () => {
  return (
    <div
      className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center bg-white/95 px-6 backdrop-blur-sm"
      role="alert"
      aria-busy="true"
      aria-label="Loading 1to1 TutorOnline"
    >
      <div className="flex flex-col items-center gap-6">
        <div
          className="relative flex h-16 w-16 items-center justify-center"
          aria-hidden="true"
        >
          <span className="absolute inset-0 rounded-full border-4 border-[#dce9f2]" />
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[var(--clr-theme-secondary)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--clr-theme-primary)]" />
        </div>
        <div className="text-center!">
          <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            <span className="text-[var(--clr-theme-primary)]">1to1</span> TutorOnline
          </p>
          <p className="mt-2! text-xs font-medium uppercase! tracking-[0.28em] text-slate-400">
            Preparing your learning experience
          </p>
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
