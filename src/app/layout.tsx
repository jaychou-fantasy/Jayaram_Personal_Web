import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jayaram Chou — Gameplay Engineering Portfolio",
  description: "Jayaram Chou | UE / C++ Gameplay Programmer · 2028. Selected projects, technical case studies and development notes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
