import { motion } from "motion/react";
import type { ReactNode } from "react";

interface PageShellProps {
  readonly title: string;
  readonly children?: ReactNode;
}

export function PageShell({ title, children }: PageShellProps): ReactNode {
  return (
    <motion.main
      className="min-h-dvh w-full px-4 py-6 md:px-8 lg:px-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-2xl font-bold md:text-4xl">{title}</h1>
      {children}
    </motion.main>
  );
}
