import { motion } from "framer-motion";
import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export default function PrimaryButton({ children, ...props }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className="w-full py-4 px-6 rounded-2xl font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-900/30 hover:opacity-95 focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
      {...props}
    >
      {children}
    </motion.button>
  );
}
