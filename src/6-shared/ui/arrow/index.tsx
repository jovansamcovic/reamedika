/** Strelica za dugmad. Nije u spisku ikonica, jer se on nudi i u adminu. */
export function Arrow({ back = false, className = "" }: { back?: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${back ? "rotate-180" : ""} ${className}`}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}
