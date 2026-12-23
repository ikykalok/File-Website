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
      <div
        className="paper-card"
        style={{
          width: "min(440px, 100%)",
          padding: "32px 28px",
          display: "grid",
          gap: "18px",
          textAlign: "center",
        }}
      >
        <span className="editorial-pill editorial-pill-green" style={{ justifySelf: "center" }}>
          Support My File
        </span>
        <p className="body-md" style={{ margin: 0, fontWeight: 700 }}>
          Taking you to the support page...
        </p>

        <div className="progress-container">
          <div className="progress-bar" id="progress-bar"></div>
        </div>
        <div className="label-sm" style={{ color: "var(--color-tertiary)" }}>
          Redirecting in <span id="countdown">5</span>s...
        </div>

        <button id="skip-btn" type="button" className="button-primary">
          Skip &amp; open now
        </button>
      </div>
    </main>
  );
}
