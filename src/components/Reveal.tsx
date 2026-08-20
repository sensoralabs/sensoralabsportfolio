import { motion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

/**
 * Scroll-triggered reveal using damped spring physics —
 * the same feel as Flutter's `Curves.easeOutBack` / spring animations.
 */
export function Reveal({ children, delay = 0, y = 26, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 130, damping: 17, mass: 0.9, delay }}
    >
      {children}
    </motion.div>
  );
}
