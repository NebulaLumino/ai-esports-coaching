import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Esports Coaching Assistant",
  description: "Personalized coaching plans and gameplay improvement strategies for esports athletes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">{children}</body>
    </html>
  );
}
