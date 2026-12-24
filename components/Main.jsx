"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import PageTransition from "./PageTransition";
import InkCursorFX from "./InkCursorFX";

export default function Main({ children }) {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-canvas flex flex-col text-ink">
        <InkCursorFX />
        <Header pathname={pathname} />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </div>
    </MotionConfig>
  );
}
