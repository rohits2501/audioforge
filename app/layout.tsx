import type { Metadata } from "next";
import { OnboardingShell } from "./onboarding/shell";
import { WebVitals } from "./web-vitals";
import "@house/tokens/theme.css";
import "@house/react/styles.css";
import "./globals.css";

const description =
  "Turn serialized-fiction scripts into multi-character audio episodes with AI voice generation, character continuity, audio quality checks, and production workflows.";

export const metadata: Metadata = {
  title: "AudioForge — Script to Audio Episode Production",
  description,
  openGraph: {
    title: "AudioForge — Script to Audio Episode Production",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AudioForge — Script to Audio Episode Production",
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body className="antialiased">
        <OnboardingShell>{children}</OnboardingShell>
        <WebVitals />
      </body>
    </html>
  );
}
