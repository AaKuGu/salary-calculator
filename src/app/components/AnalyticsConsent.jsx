"use client";

import { useEffect, useState } from "react";

const ID = "G-RBG5RS87RT";
const KEY = "finsalary.analytics-consent.v1";
const FLAG = "ga-disable-" + ID;

function clearAnalyticsCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of ["", "; domain=" + location.hostname, "; domain=.finsalary.com"]) {
      document.cookie = name + "=; Max-Age=0; path=/" + domain + "; SameSite=Lax";
    }
  }
}

function activateAnalytics(enabled) {
  if (!enabled) return;
  window[FLAG] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  if (!document.getElementById("finsalary-ga4")) {
    window.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"
    });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const script = document.createElement("script");
    script.id = "finsalary-ga4";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    script.onerror = () => script.remove();
    document.head.appendChild(script);
  } else {
    window.gtag("consent", "update", {
      analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"
    });
  }
}

export default function AnalyticsConsent({ enabled }) {
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored = null;
    try { stored = localStorage.getItem(KEY); } catch {}
    if (stored === "allow" || stored === "deny") {
      setChoice(stored);
      if (stored === "allow") activateAnalytics(enabled);
      else window[FLAG] = true;
    } else {
      window[FLAG] = true;
      setOpen(true);
    }
    setReady(true);
  }, [enabled]);

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch {}
    setChoice(value);
    setOpen(false);
    if (value === "allow") activateAnalytics(enabled);
    else {
      window[FLAG] = true;
      if (typeof window.gtag === "function") window.gtag("consent", "update", {
        analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"
      });
      clearAnalyticsCookies();
    }
  }

  if (!ready) return null;
  const buttonClass = "rounded-md border border-[#102A43] px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087c43]";
  return open ? (
    <aside aria-label="Analytics privacy choice" className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-2xl rounded-xl border border-[#dce6e0] bg-white p-4 text-[#102A43] shadow-lg sm:p-5">
      <p className="font-semibold text-base">Your privacy choices</p>
      <p className="mt-2 text-sm leading-relaxed text-[#405467]">With your permission, we use Google Analytics to understand which pages and tools people find useful. Analytics is optional; you can use FinSalary without it. We do not send your calculator inputs to Analytics. <a href="/privacy" className="underline underline-offset-2">Privacy policy</a>.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => save("deny")} className={buttonClass + " bg-white text-[#102A43]"}>Reject analytics</button>
        <button type="button" onClick={() => save("allow")} className={buttonClass + " bg-[#102A43] text-white"}>Allow analytics</button>
        {choice && <button type="button" onClick={() => setOpen(false)} className={buttonClass + " bg-white text-[#102A43]"}>Cancel</button>}
      </div>
    </aside>
  ) : (
    <button type="button" onClick={() => setOpen(true)} className="fixed bottom-3 left-3 z-40 rounded-md border border-[#dce6e0] bg-white px-3 py-2 text-xs font-semibold text-[#102A43] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087c43]">Privacy choices</button>
  );
}
