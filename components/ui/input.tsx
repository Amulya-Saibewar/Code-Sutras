import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}                              // ✅ forward ref so RHF can register
      className={cn(
        "w-full rounded-2xl border border-gray-300 bg-white/80 px-4 py-2 text-sm",
        "focus:outline-none focus:ring-2 focus:ring-brand/60 dark:bg-gray-900 dark:border-gray-800",
        className
      )}
      {...props}
    />
  );
});
