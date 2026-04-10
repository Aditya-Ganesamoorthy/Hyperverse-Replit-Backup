import type { Metadata } from "next";
import "../src/index.css";

export const metadata: Metadata = {
  title: "SensAI Intelligence",
  description: "Learning analytics frontend built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
