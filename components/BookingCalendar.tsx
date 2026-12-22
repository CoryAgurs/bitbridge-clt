"use client";

import { useEffect, useRef } from "react";
import { calLink, calUrl, notesFromSearch } from "@/lib/booking";

const EMBED_JS = "https://app.cal.com/embed/embed.js";
const NAMESPACE = "audit";

type CalQueue = {
  (...args: unknown[]): void;
  q?: unknown[];
  ns?: Record<string, CalQueue>;
  loaded?: boolean;
};

declare global {
  interface Window {
    Cal?: CalQueue;
  }
}

function createQueue(): CalQueue {
  const queue: CalQueue = (...args) => {
    (queue.q ??= []).push(args);
  };
  queue.q = [];
  return queue;
}

// Typed version of Cal.com's official embed snippet: calls are queued until embed.js loads.
function loadCal(): CalQueue {
  if (window.Cal) return window.Cal;

  const cal: CalQueue = (...args) => {
    if (!cal.loaded) {
      cal.loaded = true;
      const script = document.createElement("script");
      script.src = EMBED_JS;
      document.head.appendChild(script);
    }
    if (args[0] === "init" && typeof args[1] === "string") {
      const api = (cal.ns![args[1]] ??= createQueue());
      api.q?.push(args);
      cal.q?.push(["initNamespace", args[1]]);
      return;
    }
    cal.q?.push(args);
  };
  cal.ns = {};
  cal.q = [];
  window.Cal = cal;
  return cal;
}

export function BookingCalendar() {
  const container = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current || !container.current) return;
    started.current = true;

    const notes = notesFromSearch(window.location.search);
    const cal = loadCal();
    cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    const api = cal.ns![NAMESPACE];
    api("inline", {
      elementOrSelector: container.current,
      calLink,
      config: { layout: "month_view", theme: "light", ...(notes ? { notes } : {}) },
    });
    api("ui", {
      theme: "light",
      hideEventTypeDetails: true,
      layout: "month_view",
      cssVarsPerTheme: {
        light: {
          "cal-brand": "#C45C26",
          "cal-brand-emphasis": "#A84C1E",
          "cal-brand-text": "#FFFFFF",
        },
      },
    });
  }, []);

  return (
    <div>
      <div ref={container} className="min-h-[34rem] w-full" />
      <p className="mt-4 text-center text-sm text-muted">
        Calendar not loading?{" "}
        <a
          href={calUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-navy underline underline-offset-4 hover:text-copper"
        >
          Open the booking page on Cal.com
        </a>
      </p>
    </div>
  );
}
