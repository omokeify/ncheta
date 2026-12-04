"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Prototype behaviour for screens that have no backend yet:
 * switches toggles, chips and segmented controls, and says so when an action is not connected.
 * Replace screen by screen as real features are built.
 */
export function Behaviours() {
  const [toast, setToast] = useState("");
  const path = usePathname();

  useEffect(() => setToast(""), [path]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function onClick(event: MouseEvent) {
      const el = event.target as HTMLElement;
      // Screens with real behaviour handle their own clicks.
      if (el.closest("[data-live]")) return;
      const toggle = el.closest(".screen .toggle, .admin .toggle");
      if (toggle) {
        toggle.classList.toggle("on");
        return;
      }
      const choice = el.closest(".seg span, .chip, .radio");
      if (choice?.parentElement && !choice.closest("a, .studio")) {
        const group = choice.classList.contains("radio") ? choice.closest(".screen-col, .main") : choice.parentElement;
        const kind = choice.classList.contains("radio") ? ".radio" : choice.tagName.toLowerCase() + (choice.classList.contains("chip") ? ".chip" : "");
        group?.querySelectorAll(kind).forEach((other) => other.classList.remove("on"));
        choice.classList.add("on");
        return;
      }
      if (el.closest("[data-todo]")) {
        event.preventDefault();
        setToast("This action isn’t connected yet.");
        clearTimeout(timer);
        timer = setTimeout(() => setToast(""), 2500);
      }
    }
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(timer);
    };
  }, []);

  return <div role="status" aria-live="polite" className={toast ? "toast show" : "toast"}>{toast}</div>;
}
