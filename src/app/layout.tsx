import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Logesh M — UI/UX Designer & Frontend Developer",
  description: "Portfolio of Logesh M — UI/UX Designer and Frontend Developer designing intelligent digital experiences.",
  authors: [{ name: "Logesh M" }],
  openGraph: { title: "Logesh M — UI/UX Designer & Frontend Developer", description: "Designing intelligent digital experiences.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#06060a" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
