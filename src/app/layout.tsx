import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Repwise",
  description: "A simple Next.js foundation for building your main project.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
