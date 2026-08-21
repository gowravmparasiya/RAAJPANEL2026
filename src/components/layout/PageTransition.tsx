"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { useContext, useRef } from "react";

function FrozenRouter(props: { children: React.ReactNode }) {
  const context = useContext(LayoutRouterContext);
  const frozen = useRef(context).current;
  
  if (!frozen) {
    return <>{props.children}</>;
  }

  return (
    <LayoutRouterContext.Provider value={frozen}>
      {props.children}
    </LayoutRouterContext.Provider>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={pathname} className="flex-grow flex flex-col w-full h-full relative">
        <FrozenRouter>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="flex-grow flex flex-col w-full"
          >
            {children}
          </motion.div>
        </FrozenRouter>

        {/* 1. Gold Layer (Slides up first to cover the old page) */}
        <motion.div
          className="fixed inset-0 bg-[#C59B27] z-[100] pointer-events-none"
          initial={{ top: "0%" }} // Started covering the screen
          animate={{ top: "-100%" }} // Slide up out of view
          exit={{ top: "0%" }} // Slide up from bottom to cover screen (wait, it goes from -100% to 0%? No, we need it to start from 100%)
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          // We can't set exit's starting point dynamically without variants. 
          // But if it's currently at top: -100%, and exit is top: 0%, it slides DOWN to cover.
        />

        {/* 2. Navy Layer (Slides down to cover, then slides down to reveal) */}
        <motion.div
          className="fixed inset-0 bg-[#0A2A5E] z-[101] pointer-events-none"
          initial={{ y: "0%" }} 
          animate={{ y: "-100%" }} 
          exit={{ y: "0%" }} 
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Logo fades out early to look snappy */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
             <img src="/official-logo.png" alt="RAAJPANEL" className="h-16 w-auto object-contain brightness-0 invert drop-shadow-lg" />
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
