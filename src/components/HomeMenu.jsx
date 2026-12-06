import { NAV } from "./nav";

const HomeMenu = ({ openWindow, onSecret, onClose }) => {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] max-w-[92vw] sm:max-w-[70vw]">
      <div className="animate-window-in rounded-lg overflow-hidden bg-white/85 dark:bg-black/50 backdrop-blur-sm dark:backdrop-blur-xl border-3 border-orange-400 dark:border-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.45)] flex flex-col">
        {/* Title Bar */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 bg-black/75 backdrop-blur-md border-b-3 border-orange-400 dark:border-white/80">
          <span className="text-white">~/home</span>
          <button
            onClick={onClose}
            aria-label="close home"
            className="text-white px-1 cursor-pointer rounded hover:bg-white/20 transition-colors"
          >
            [x]
          </button>
        </div>

        {/* Content Area */}
        <div className="flex items-center justify-center px-4 py-10 sm:h-[600px] sm:max-h-[80vh]">
          <div className="flex flex-col items-center gap-3 sm:gap-4 text-center">
            <h1 className="text-4xl sm:text-6xl text-black/75 dark:text-white">
              hi! i'm{" "}
              <span className="text-orange-400 dark:text-red-400">amir</span>
              <span className="cursor-blink text-orange-400 dark:text-red-400">
                _
              </span>
            </h1>
            <h2 className="text-base sm:text-xl text-black/55 dark:text-white/75">
              developer <span className="text-orange-400 dark:text-red-400">|</span> cs @ sfu
            </h2>

            {/* Navigation */}
            <nav className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-6 sm:mt-10">
              {NAV.map(({ key, icon: Icon, label }) => (
                <button
                  key={key}
                  onClick={() => (key === "secret" ? onSecret() : openWindow(key))}
                  className="group flex flex-col items-center gap-2 w-28 px-3 py-3 rounded-lg cursor-pointer border-2 border-transparent text-black/65 dark:text-white/90 hover:border-orange-400 hover:bg-orange-400/10 dark:hover:border-red-400/80 dark:hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Icon
                    size={24}
                    className="text-black/35 dark:text-white/70 group-hover:text-orange-400 dark:group-hover:text-red-400 transition-colors duration-300"
                  />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeMenu;
