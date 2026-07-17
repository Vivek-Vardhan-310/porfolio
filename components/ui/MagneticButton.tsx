"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  variant?: "primary" | "outline";
  as?: "button" | "a";
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  target,
  variant = "primary",
  as = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.2;
    const deltaY = (e.clientY - centerY) * 0.2;
    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-accent hover:bg-accent-light text-white shadow-lg shadow-accent/20 hover:shadow-accent/40",
    outline:
      "border border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/60",
  };

  const Component = as === "a" ? "a" : "button";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      <Component
        className={cn(baseStyles, variants[variant], className)}
        onClick={onClick}
        {...(as === "a" ? { href, target, rel: target === "_blank" ? "noopener noreferrer" : undefined } : {})}
      >
        {children}
      </Component>
    </motion.div>
  );
}
