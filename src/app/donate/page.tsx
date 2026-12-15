"use client";

import { useEffect } from "react";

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
      <div className="frame-outer" style={{ width: "min(440px, 100%)" }}>
        <div className="frame-topbar">
          <span>SUPPORT_REDIRECT</span>
          <span>COFFEE</span>
        </div>
        <div className="glass-reading" style={{ border: 0, borderRadius: 0, padding: "28px", display: "grid", gap: "16px", textAlign: "center" }}>
          <p style={{ margin: 0, fontWeight: 600 }}>Taking you to the support page...</p>

          <div className="progress-container">
            <div className="progress-bar" id="progress-bar"></div>
          </div>
          <div className="code-sm" style={{ color: "var(--ink-secondary)" }}>
            Redirecting in <span id="countdown">5</span>s...
          </div>

          <button id="skip-btn" type="button" className="btn btn-maroon">
            SKIP &amp; OPEN NOW
          </button>
        </div>
      </div>
    </main>
  );
}
