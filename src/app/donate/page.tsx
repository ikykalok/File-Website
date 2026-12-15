"use client";

import { useEffect } from "react";
import { OsWindow } from "@/components/OsWindow";

export default function DonatePage() {
  useEffect(() => {
    const redirectUrl = "https://buymeacoffee.com/ikyk";
    const totalTime = 5000;
    const intervalTime = 50;
    let elapsedTime = 0;

    const progressBar = document.getElementById("progress-bar");
    const countdownEl = document.getElementById("countdown");
    const skipBtn = document.getElementById("skip-btn");

    function redirectNow() {
      window.location.href = redirectUrl;
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        setTimeout(redirectNow, 150);
      });
    }

    const timer = setInterval(() => {
      elapsedTime += intervalTime;
      const percentage = (elapsedTime / totalTime) * 100;
      if (progressBar) progressBar.style.width = percentage + "%";

      const remainingSeconds = Math.ceil((totalTime - elapsedTime) / 1000);
      if (countdownEl) countdownEl.textContent = String(remainingSeconds);

      if (elapsedTime >= totalTime) {
        clearInterval(timer);
        redirectNow();
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <main className="donate-wrapper">
      <h1 className="sr-only">Support My File Development</h1>
      <OsWindow
        title="SUPPORT_REDIRECT.EXE"
        badge={<span className="chip chip-butter">COFFEE</span>}
      >
        <div style={{ display: "grid", gap: "16px", textAlign: "center", padding: "12px 6px" }}>
          <p style={{ margin: 0, fontWeight: 600 }}>Taking you to the support page...</p>

          <div className="progress-container">
            <div className="progress-bar" id="progress-bar"></div>
          </div>
          <div className="redirect-text">
            Redirecting in <span id="countdown">5</span>s...
          </div>

          <button id="skip-btn" type="button" className="btn btn-primary">
            Skip &amp; Open Now
          </button>
        </div>
      </OsWindow>
    </main>
  );
}
