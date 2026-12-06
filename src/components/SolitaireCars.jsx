import { useEffect, useRef } from "react";

// Windows-Solitaire-style win effect: cars launch from the car window,
// bounce along the bottom of the screen and leave a trail (the canvas is
// never cleared while they run). Click anywhere to wipe it early.
const CARS = 6; // how many cars get launched
const LAUNCH_EVERY = 650; // ms between launches
const GRAVITY = 0.55;
const BOUNCE = 0.78; // fraction of speed kept on each bounce

const SolitaireCars = ({ run, onDone }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!run) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.opacity = "1";

    const carW = W < 640 ? 110 : 160;
    const carH = carW * (250 / 400); // gif is 400x250

    let cars = [];
    let launched = 0;
    let raf = 0;
    let finished = false;
    const timers = [];

    // the gif inside the open window: drawing it each frame captures its
    // current spin frame, so the trail shows the car rotating
    const source = () => document.querySelector("img[data-car]");

    const launch = () => {
      const img = source();
      if (!img) return; // window was closed: stop launching
      const r = img.getBoundingClientRect();
      const dir = Math.random() < 0.5 ? -1 : 1;
      cars.push({
        x: r.left + r.width / 2 - carW / 2,
        y: r.top + r.height / 2 - carH / 2,
        vx: dir * (3 + Math.random() * 5),
        vy: -(2 + Math.random() * 8),
      });
      launched++;
      if (launched < CARS) timers.push(setTimeout(launch, LAUNCH_EVERY));
    };

    const step = () => {
      const img = source();
      cars = cars.filter((c) => c.x > -carW && c.x < W);
      for (const c of cars) {
        c.vy += GRAVITY;
        c.x += c.vx;
        c.y += c.vy;
        if (c.y + carH > H) {
          c.y = H - carH;
          c.vy = -c.vy * BOUNCE;
        }
        if (img) ctx.drawImage(img, c.x, c.y, carW, carH);
      }
      const allLaunched = launched >= CARS || !img;
      if (cars.length === 0 && allLaunched) {
        finish(2000); // let the trail sit for a moment, then fade it
        return;
      }
      raf = requestAnimationFrame(step);
    };

    const finish = (delay) => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      timers.push(
        setTimeout(() => {
          canvas.style.opacity = "0"; // CSS fades it out
          timers.push(setTimeout(onDone, 800));
        }, delay),
      );
    };

    const wipe = () => finish(0);
    window.addEventListener("pointerdown", wipe);

    // wait for the window's pop-in animation before the first launch
    timers.push(
      setTimeout(() => {
        launch();
        raf = requestAnimationFrame(step);
      }, 300),
    );

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", wipe);
    };
  }, [run, onDone]);

  if (!run) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-[300] transition-opacity duration-700"
    />
  );
};

export default SolitaireCars;
