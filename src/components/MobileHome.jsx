import { ChevronRight } from "lucide-react";
import { NAV } from "./nav";

// Phone layout: a frosted panel centred on the screen (waves below it) with
// the intro and the sections as a list of rows.
const MobileHome = ({ openWindow, onSecret }) => {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3 pt-16 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="animate-window-in overflow-hidden rounded-xl bg-white/85 dark:bg-black/60 backdrop-blur-md dark:backdrop-blur-xl border-3 border-orange-400 dark:border-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.45)]">
        {/* Title bar */}
        <div className="px-4 py-2 bg-black/75 border-b-3 border-orange-400 dark:border-white/80 text-white">
          ~/home
        </div>

        {/* Intro */}
        <div className="px-5 pt-6 pb-5">
          <h1 className="text-4xl text-black/75 dark:text-white">
            hi! i'm{" "}
            <span className="text-orange-400 dark:text-red-400">amir</span>
            <span className="cursor-blink text-orange-400 dark:text-red-400">
              _
            </span>
          </h1>
          <p className="mt-2 text-black/55 dark:text-white/70">
            developer{" "}
            <span className="text-orange-400 dark:text-red-400">|</span> cs @
            sfu
          </p>
        </div>

        {/* Sections */}
        <nav className="border-t border-black/10 dark:border-white/15">
          {NAV.map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => (key === "secret" ? onSecret() : openWindow(key))}
              className="group w-full flex items-center gap-4 px-5 py-4 text-left text-lg text-black/75 dark:text-white border-b border-black/10 dark:border-white/15 last:border-b-0 active:bg-orange-400/15 dark:active:bg-white/10"
            >
              <Icon
                size={20}
                className="text-orange-400 dark:text-red-400 shrink-0"
              />
              <span className="flex-1">{label}</span>
              <ChevronRight
                size={18}
                className="text-black/30 dark:text-white/40"
              />
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MobileHome;
