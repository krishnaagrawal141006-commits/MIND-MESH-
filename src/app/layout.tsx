import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindMesh AI - Turn conversations into clarity",
  description: "AI-powered collaboration platform that converts conversations into structured insights, summaries, mind maps, and tasks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}
