import Link from "next/link";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import ThemeToggle from "@/components/nav/themetoggle";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Bruce Chen | Software Engineer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="sticky top-0 z-50 border-b border-card-border bg-white/80 backdrop-blur dark:bg-zinc-900/60">
            <div className="container mx-auto flex items-center justify-between gap-3 p-4">
              <Link href="/" className="text-lg font-semibold tracking-tight hover:text-brand">
                {metadata.title}
              </Link>
              <ThemeToggle />
            </div>
          </header>
          <main className="container mx-auto p-6">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
