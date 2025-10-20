import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Support Troubleshooting Flowchart",
  description: "AI-powered support troubleshooting flowchart generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
