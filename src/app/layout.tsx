import type { Metadata } from "next";
import "./globals.css";
import UIOverlay from "@/components/ui/UIOverlay";

export const metadata: Metadata = {
  title: "Outer Wilds - Portfolio",
  description: "An immersive space exploration portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="m-0 p-0 overflow-hidden bg-black">
        {children}
        <UIOverlay />
      </body>
    </html>
  );
}
