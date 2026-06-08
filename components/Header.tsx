"use client";

import { motion } from "framer-motion";
import { getGreeting } from "@/lib/utils";

export default function Header() {
  return (
    <header className="text-center pt-6 pb-2 px-4">
      <motion.h1
        className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        🐹 Oreo
      </motion.h1>
      <motion.p
        className="text-xs text-gray-400 mt-1 font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.28 }}
      >
        {getGreeting()}
      </motion.p>
    </header>
  );
}
