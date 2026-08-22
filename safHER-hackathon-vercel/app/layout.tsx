import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "safHER — Don't Just Get There. Get There Safer.",
  description: "Time-aware, community-powered safety intelligence for navigation."
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
