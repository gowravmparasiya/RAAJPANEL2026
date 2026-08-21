"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { useContext, useRef } from "react";

// For freezing the previous route during exit animations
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
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex-grow flex flex-col w-full"
          >
            {children}
          </motion.div>
        </FrozenRouter>

        {/* The Curtain Wipe Layers */}
        <motion.div
          className="fixed inset-0 bg-[#0A2A5E] z-[100] pointer-events-none"
          initial={{ top: "100%" }}
          animate={{ top: "100%" }}
          exit={{ top: "0%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.div
          className="fixed inset-0 bg-[#C59B27] z-[101] pointer-events-none"
          initial={{ top: "100%" }}
          animate={{ top: "100%" }}
          exit={{ top: "0%" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
