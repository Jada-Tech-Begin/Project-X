import { motion, useReducedMotion } from "motion/react";

type BlobsProps = { variant?: "dark" | "light" };

const SETS = {
  dark: [
    { color: "#125C56", size: 520, x: "-8%", y: "-10%", delay: 0 },
    { color: "#C98A2C", size: 420, x: "62%", y: "8%", delay: 1.4 },
    { color: "#6E1E3D", size: 460, x: "28%", y: "58%", delay: 2.6 },
  ],
  light: [
    { color: "#125C56", size: 380, x: "-6%", y: "12%", delay: 0 },
    { color: "#C98A2C", size: 320, x: "70%", y: "-6%", delay: 1.8 },
    { color: "#6E1E3D", size: 300, x: "45%", y: "62%", delay: 3 },
  ],
};

/** Signature motif: blurred pigment blobs bleeding behind frosted glass. */
export function Blobs({ variant = "dark" }: BlobsProps) {
  const reduce = useReducedMotion();
  const blobs = SETS[variant];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: b.x,
            top: b.y,
            background: b.color,
            filter: "blur(90px)",
            opacity: variant === "dark" ? 0.55 : 0.3,
          }}
          animate={
            reduce
              ? { x: 0, y: 0 }
              : { x: [0, 40, -20, 0], y: [0, -30, 25, 0], scale: [1, 1.08, 0.96, 1] }
          }
          transition={{
            duration: 26 + i * 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: b.delay,
          }}
        />
      ))}
    </div>
  );
}