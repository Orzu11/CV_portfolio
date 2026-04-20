import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orzumurod Suyunboyev — Frontend Developer",
  description: "Junior Frontend Developer from Tashkent. React · Next.js · TypeScript.",
  authors: [{ name: "Orzumurod Suyunboyev" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
