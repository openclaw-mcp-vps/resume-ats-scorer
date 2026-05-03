import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResumeATS Scorer — Beat ATS Systems & Land More Interviews",
  description: "Test your resume against common ATS parsing algorithms and get specific formatting fixes to improve your pass rate. Used by job seekers and career coaches."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1eb34ff2-85cd-4cfd-8195-e5ca2a5cd6e2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
