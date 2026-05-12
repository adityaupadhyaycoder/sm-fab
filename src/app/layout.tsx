import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "S Moat Fabrications | Commercial and Industrial Welding",
  description:
    "S Moat Fabrications delivers structural steel, on-site welding, and custom metalwork across Manchester, Cheshire, and the North West.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-surface text-on-surface font-body-md ember-scrollbar overflow-x-hidden pb-24 md:pb-0">{children}</body>
    </html>
  );
}
