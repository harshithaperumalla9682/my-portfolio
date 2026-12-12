import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harshitha Perumalla | AI & ML Portfolio",
  description:
    "Portfolio of Harshitha Perumalla, AI & ML student building full-stack web apps with React, Node.js and MongoDB.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}