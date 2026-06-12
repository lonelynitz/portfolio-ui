"use client";

import { motion } from "framer-motion";
import { type ComponentProps } from "react";

export function MotionLink({
  whileHover = { scale: 1.04 },
  whileTap = { scale: 0.96 },
  transition = { duration: 0.15, ease: "easeOut" },
  ...props
}: ComponentProps<typeof motion.a>) {
  return (
    <motion.a
      whileHover={whileHover}
      whileTap={whileTap}
      transition={transition}
      {...props}
    />
  );
}
