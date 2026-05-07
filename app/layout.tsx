import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Developer Burnout Pattern Detector",
  description: "Detect burnout patterns in developer work habits using Git commits, work hours, and code quality metrics."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="20c7bdb6-181b-4723-b637-97e7b396f278"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
