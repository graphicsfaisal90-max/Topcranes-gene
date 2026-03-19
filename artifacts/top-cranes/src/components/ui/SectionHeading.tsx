import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  light?: boolean;
}

export function SectionHeading({ title, subtitle, centered = false, className, light = false }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className={cn("flex items-center mb-3", centered && "justify-center")}>
          {!centered && <div className="w-12 h-1 bg-primary mr-4" />}
          {subtitle && (
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              {subtitle}
            </span>
          )}
          {centered && subtitle && <div className="w-12 h-1 bg-primary ml-4" />}
        </div>
        <h2 className={cn(
          "text-4xl md:text-5xl font-display",
          light ? "text-background" : "text-white"
        )}>
          {title}
        </h2>
      </motion.div>
    </div>
  );
}
