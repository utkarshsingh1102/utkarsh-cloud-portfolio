import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/layout/ThemeProvider";
import ConsoleLayout from "@/components/layout/ConsoleLayout";

export const metadata: Metadata = {
  title: "Utkarsh Singh | Cloud Portfolio",
  description: "AWS Console-inspired portfolio of Utkarsh Singh — Cloud & Full-Stack Engineer",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <ConsoleLayout>{children}</ConsoleLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
