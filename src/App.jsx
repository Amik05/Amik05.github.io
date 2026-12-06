import { useState, useEffect, useRef, useCallback } from "react";
import WaveEffect from "./components/WaveEffect";
import Window from "./components/Window";
import Modal from "./components/Modal";
import HomeMenu from "./components/HomeMenu";
import MobileHome from "./components/MobileHome";
import SolitaireCars from "./components/SolitaireCars";
import {
  AboutContent,
  ContactContent,
  ProjectsContent,
  OtherContent,
} from "./components/contents";

const WINDOWS_DEF = [
  { id: "about", title: "about", content: AboutContent },
  { id: "projects", title: "projects", content: ProjectsContent },
  { id: "contact", title: "contact", content: ContactContent },
  { id: "other", title: "???", content: OtherContent },
];

function App() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const playMusic = () => {
    const audio = audioRef.current;
    if (playing) {
      audio.pause();
    } else {
      // skip the silent intro only on the very first play
      if (audio.currentTime === 0) audio.currentTime = 0.3;
      audio.play();
    }
    setPlaying(!playing);
  };

  // Phones get modals instead of draggable windows
  const mobileQuery = "(max-width: 639px)";
  const [isMobile, setIsMobile] = useState(
    window.matchMedia(mobileQuery).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(mobileQuery);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Home window can be closed and reopened
  const [homeOpen, setHomeOpen] = useState(true);
  // Light/Dark mode
  const [darkMode, setDarkMode] = useState(
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
    document.body.classList.toggle("dark");
  };

  // Listen for theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    // set initial class
    document.body.classList.toggle("dark", darkMode);

    // listen for system theme changes
    const handleChange = (e) => {
      setDarkMode(e.matches);
      document.body.classList.toggle("dark", e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    // cleanup listener on unmount
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Warm the cache for images that only appear after a click
  useEffect(() => {
    const preload = () =>
      [
        "/apple.webp",
        "/orange.webp",
        "/nujabesLight.webp",
        "/nujabesDark.webp",
        "/lego.webp",
        "/rotatingCar.gif",
      ].forEach((src) => {
        new Image().src = src;
      });
    if (document.readyState === "complete") preload();
    else window.addEventListener("load", preload, { once: true });
    return () => window.removeEventListener("load", preload);
  }, []);

  // Phone status-bar colour follows the site theme (matches the top edge of the picture)
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", darkMode ? "#525252" : "#ffffff");
  }, [darkMode]);

  // Easter egg: ??? opens the car window and sets off the solitaire bounce.
  // Each click bumps the counter, which restarts the effect.
  const [solitaireRun, setSolitaireRun] = useState(0);
  const endSolitaire = useCallback(() => setSolitaireRun(0), []);
  const openSecret = () => {
    openWindow("other");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setSolitaireRun((n) => n + 1);
  };

  // Windows states ---------------------------------------------------------------------
  const [windows, setWindows] = useState([]);

  const openWindow = (id) => {
    // find window definition
    const def = WINDOWS_DEF.find((w) => w.id === id);
    if (!def) return;

    // create new window object
    setWindows((prev) => {
      // check if window is in the array
      const isOpen = prev.find((w) => w.id === id);
      if (isOpen) {
        // already open: just bring it to the front
        const maxZ = Math.max(...prev.map((w) => w.zIndex));
        return prev.map((w) => (w.id === id ? { ...w, zIndex: maxZ + 1 } : w));
      }

      // Get an offset
      const offset = prev.length * 28;
      const maxZ = Math.max(100, ...prev.map((w) => w.zIndex));

      // Get the middle of the screen + custom offset
      // on narrow screens start near the left edge so the window fits
      const centerX =
        window.innerWidth < 640 ? 8 : window.innerWidth / 5;
      const centerY = window.innerHeight / 25;

      return [
        ...prev,
        {
          id: id,
          title: def.title,
          zIndex: maxZ + 1,
          position: { x: centerX + offset, y: centerY + offset },
        },
      ];
    });
  };

  const closeWindow = (id) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  };

  const bringToFront = (id) => {
    setWindows((prev) => {
      const maxZ = Math.max(...prev.map((w) => w.zIndex), 0);
      return prev.map((w) => (w.id === id ? { ...w, zIndex: maxZ + 1 } : w));
    });
  };

  // Main ---------------------------------------------------------------------------------

  return (
    <div className={`relative min-h-screen ${darkMode ? "dark" : ""}`}>
      {/* Wave Effect */}
      <WaveEffect darkMode={darkMode} />

      <div className="fixed inset-0 select-none">
        {/* Home Menu */}
        {isMobile ? (
          <MobileHome openWindow={openWindow} onSecret={openSecret} />
        ) : homeOpen ? (
          <HomeMenu
            openWindow={openWindow}
            onSecret={openSecret}
            onClose={() => setHomeOpen(false)}
          />
        ) : (
          <button
            onClick={() => setHomeOpen(true)}
            className="animate-window-in fixed bottom-0 left-0 m-4 sm:m-6 z-50 px-3 py-2 rounded-lg bg-black/75 text-white border-3 border-orange-400 dark:border-white/80 cursor-pointer shadow-lg hover:-translate-y-0.5 hover:bg-black/85"
          >
            ~/home
          </button>
        )}

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title={darkMode ? "switch to light mode" : "switch to dark mode"}
          className="group absolute top-0 left-0 m-2 sm:m-3 z-50 cursor-pointer rounded-xl"
        >
          <img
            src={darkMode ? "/apple.webp" : "/orange.webp"}
            alt={darkMode ? "apple (switch to light mode)" : "orange (switch to dark mode)"}
            className="w-14 h-14 sm:w-17 sm:h-17 dark:p-1 drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)] group-hover:-rotate-12 group-hover:scale-110 group-active:scale-95"
          />
        </button>

        {/* Audio */}
        <div className="fixed top-0 right-0 sm:top-auto sm:bottom-0 z-50 flex items-center gap-2 m-2 sm:m-6">
          <audio ref={audioRef} src="/world_without_words.mp3" preload="none" loop />
          {playing && (
            <span className="animate-window-in hidden sm:inline-block px-3 py-1 rounded-full text-sm bg-black/70 text-white border-2 border-orange-400 dark:border-white/70 shadow-lg">
              ♪ world without words
            </span>
          )}
          <button
            onClick={playMusic}
            title={playing ? "pause music" : "play music"}
            aria-label={playing ? "pause music" : "play music"}
            className="cursor-pointer rounded-full hover:scale-105 active:scale-95"
          >
            <img
              className="vinyl-spin hue-rotate-200 brightness-75 saturate-150 opacity-85 dark:opacity-100 w-14 h-14 sm:w-32 sm:h-32"
              // pausing the animation freezes the record where it is; playing resumes from there
              style={{ animationPlayState: playing ? "running" : "paused" }}
              src="/vinyl.webp"
              alt=""
            />
          </button>
        </div>

        {/* Easter egg: solitaire-style bouncing cars */}
        <SolitaireCars run={solitaireRun} onDone={endSolitaire} />

        {/* Phone: show the most recently opened section as a modal */}
        {isMobile &&
          windows.length > 0 &&
          (() => {
            const w = windows.reduce((a, b) => (b.zIndex > a.zIndex ? b : a));
            const Content = WINDOWS_DEF.find((d) => d.id === w.id).content;
            return (
              <Modal title={w.title} onClose={() => setWindows([])}>
                <Content />
              </Modal>
            );
          })()}

        {/* Desktop: draggable windows */}
        {!isMobile && windows.map((w) => {
          const def = WINDOWS_DEF.find((d) => d.id === w.id);
          const Content = def.content;

          const topZ = Math.max(...windows.map((x) => x.zIndex));

          return (
            <Window
              key={w.id}
              active={w.zIndex === topZ}
              title={w.title}
              onClose={() => closeWindow(w.id)}
              onFocus={() => bringToFront(w.id)}
              zIndex={w.zIndex}
              initialPosition={w.position}
            >
              <Content />
            </Window>
          );
        })}
      </div>
    </div>
  );
}

export default App;
