import { useEffect } from "react";

// Phone version of Window: a sheet that slides up from the bottom.
// Closes on [x], tapping the dimmed area above it, or Escape.
const Modal = ({ title, onClose, children }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[200] flex items-end bg-black/40 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="animate-sheet-in w-full max-h-[85vh] flex flex-col overflow-hidden rounded-t-2xl bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl border-3 border-b-0 border-orange-400 dark:border-white/80 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.4)]"
      >
        <div className="flex items-center justify-between px-4 py-2 bg-black/75 border-b-3 border-orange-400 dark:border-white/80">
          <span className="text-white">~/{title}</span>
          <button
            onClick={onClose}
            aria-label={`close ${title}`}
            className="text-white px-1 cursor-pointer rounded hover:bg-white/20 transition-colors"
          >
            [x]
          </button>
        </div>
        <div className="overflow-y-auto pb-[env(safe-area-inset-bottom)]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
