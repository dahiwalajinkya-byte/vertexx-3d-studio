import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VERTEXX 3D STUDIO | Architectural Visualization",
  description:
    "Architectural CGI, photorealistic exterior and interior renders, and 3D walkthroughs by VERTEXX 3D STUDIO.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}