import Draggable from "react-draggable";
import { useRef } from "react";

const Window = ({
  title,
  onClose,
  onFocus,
  children,
  initialPosition,
  zIndex,
  active,
}) => {
  const nodeRef = useRef(null);
  return (
    <Draggable
      handle=".title-bar"
      cancel="button"
      nodeRef={nodeRef}
      bounds="parent"
      defaultPosition={initialPosition ?? { x: 80, y: 60 }}
      onStart={onFocus}
    >
      {/* outer div is moved by Draggable; inner div holds the look + entrance animation */}
      <div
        ref={nodeRef}
        onMouseDown={onFocus}
        className="absolute"
        style={{ zIndex }}
      >
        <div
          className={`animate-window-in overflow-hidden w-fit min-w-[280px] max-w-[min(760px,92vw)] max-h-[min(600px,80vh)] rounded-lg bg-white/85 dark:bg-black/55 backdrop-blur-sm dark:backdrop-blur-xl border-3 border-orange-400 dark:border-white/80 ${
            active
              ? "shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
              : "shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)]"
          }`}
        >
          <div
            className={`title-bar flex items-center justify-between gap-4 px-3 py-2 border-b-3 border-orange-400 dark:border-white/80 cursor-grab active:cursor-grabbing ${
              active ? "bg-black/75" : "bg-black/50"
            }`}
          >
            <span className="text-white">~/{title}</span>
            <button
              onClick={onClose}
              aria-label={`close ${title}`}
              className="text-white px-1 cursor-pointer rounded hover:bg-white/20 transition-colors"
            >
              [x]
            </button>
          </div>
          <div className="overflow-y-auto max-h-[min(550px,calc(80vh-3rem))]">
            {children}
          </div>
        </div>
      </div>
    </Draggable>
  );
};

export default Window;
