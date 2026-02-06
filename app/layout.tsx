import type { Metadata } from "next";
import "./globals.css";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "OBG Genius",
  description: "OBG Genius - Quiz Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className="font-sans antialiased">
        <div className="min-h-screen">
          <header className="glass border-b border-white/10 sticky top-0 z-40">
            <div className="container mx-auto px-4 py-2 flex justify-between items-center">
              <Logo />
              <div className="flex items-center gap-2">
                <ThemeToggle />
              </div>
            </div>
          </header>
          <main className="container mx-auto px-4 py-6 sm:py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
