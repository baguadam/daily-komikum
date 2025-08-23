import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

type Props = HTMLMotionProps<"button"> & {
  children: ReactNode;
};

export default function PrimaryButton({ children, ...props }: Props) {
  return (
    <motion.button
      whileTap={{ scale: props.disabled ? 1 : 0.98 }}
      className={`w-full py-4 px-6 rounded-2xl font-semibold shadow-lg focus:outline-none focus:ring-4
        ${
          props.disabled
            ? "bg-gray-500/40 text-gray-300 cursor-not-allowed"
            : "bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-emerald-900/30 hover:opacity-95 focus:ring-emerald-400/40"
        }`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
