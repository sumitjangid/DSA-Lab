import type { Metadata } from "next";
import Link from "next/link";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "O(better)",
  description: "A free, browser-only practice companion for the Grind 75 list.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Header />
          {children}
          <footer className="mt-auto border-t border-border">
            <div className="mx-auto flex w-full max-w-6xl justify-end px-4 py-5 text-sm text-muted">
              <Link className="hover:text-text" href="/credits">Credits and legal</Link>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
