"use client";

import { MotionConfig } from "framer-motion";
import ThemeProviderWrapper from "./ThemeProviderWrapper";

export default function ClientWrapper({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProviderWrapper>{children}</ThemeProviderWrapper>
    </MotionConfig>
  );
}
