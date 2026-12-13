import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import ScrollProgress from "@/components/scroll-progress";
import GradientBg from "@/components/gradient-bg";
import LoadingScreen from "@/components/loading-screen";
import BackToTop from "@/components/back-to-top";
import CommandPalette from "@/components/command-palette";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="portfolio-theme">
      <GradientBg />
      <ScrollProgress />
      <LoadingScreen />
      <CommandPalette />
      {children}
      <BackToTop />
    </ThemeProvider>
  );
}
