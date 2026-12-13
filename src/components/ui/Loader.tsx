"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type LoaderProps = {
  show: boolean;
  message: string;
  img: string;
  alt: string;
};
let locks = 0;
let previousOverflow = "";
let previousFocus: HTMLElement | null = null;
const inertStates = new Map<HTMLElement, boolean>();
function lockScreen() {
  if (locks++ === 0) {
    previousOverflow = document.body.style.overflow;
    previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    const content = document.getElementById("gymflow-content");
    if (content) {
      inertStates.set(content, content.inert);
      content.inert = true;
    }
  }
  return () => {
    if (--locks === 0) {
      document.body.style.overflow = previousOverflow;
      for (const [el, value] of inertStates) el.inert = value;
      inertStates.clear();
      if (previousFocus?.isConnected)
        previousFocus.focus({ preventScroll: true });
      previousFocus = null;
    }
  };
}
export default function Loader({ show, message, img, alt }: LoaderProps) {
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState("");
  const overlay = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted || !show) return;
    const unlock = lockScreen();
    overlay.current?.focus({ preventScroll: true });
    return unlock;
  }, [mounted, show]);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          ref={overlay}
          tabIndex={-1}
          className="gym-loader-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: reduced ? 0 : 0.18 }}
          onKeyDown={(e) => {
            if (e.key === "Tab") e.preventDefault();
          }}
        >
          <motion.div
            className="gym-loader-card"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            initial={{ scale: reduced ? 1 : 0.96 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            {img && failed !== img ? (
              <img
                className="gym-loader-image"
                src={img}
                alt={alt}
                onError={() => setFailed(img)}
              />
            ) : (
              alt && <span className="gym-loader-alt">{alt}</span>
            )}
            <span className="gym-loader-spinner" aria-hidden="true" />
            <p>{message || "Loading…"}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
