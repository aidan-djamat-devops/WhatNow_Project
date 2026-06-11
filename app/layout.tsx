import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "What Now?",
  description: "Your personal idea vault — pick something to build.",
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
