import Link from "next/link";
import type { Metadata } from "next";
import { OsWindow } from "@/components/OsWindow";

export const metadata: Metadata = {
  title: "Page Not Found - My File",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="not-found">
      <OsWindow
        title="SYSTEM_ERROR_404.SYS"
        badge={<span className="chip chip-coral">404</span>}
      >
        <div style={{ display: "grid", gap: "14px", padding: "12px 4px" }}>
          <h1 className="headline-lg">Page not found</h1>
          <p style={{ color: "var(--text-secondary)", margin: 0 }}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div>
            <Link href="/" className="btn btn-primary">
              Back to My File OS
            </Link>
          </div>
        </div>
      </OsWindow>
    </main>
  );
}
