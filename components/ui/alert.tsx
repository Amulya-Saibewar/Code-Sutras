import { ReactNode } from "react";
export function Alert({ title, children, variant = "error" }: { title: string; children: ReactNode; variant?: "error" | "success" | "info" }) {
const styles = {
error: "bg-red-50 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-200 dark:border-red-800",
success: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-200 dark:border-emerald-800",
info: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-200 dark:border-blue-800",
} as const;
return (
<div className={`rounded-2xl border p-4 ${styles[variant]}`}>
<div className="font-semibold mb-1">{title}</div>
<div className="text-sm">{children}</div>
</div>
);
}