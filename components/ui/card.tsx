import { ReactNode } from "react";
import { cn } from "../../lib/utils";


export function Card({ children, className }: { children: ReactNode; className?: string }) {
return <div className={cn("rounded-3xl border border-gray-200 bg-white p-6 shadow-soft dark:bg-gray-900 dark:border-gray-800", className)}>{children}</div>;
}
export function CardTitle({ children }: { children: ReactNode }) {
return <h3 className="text-lg font-semibold mb-2">{children}</h3>;
}
export function CardDesc({ children }: { children: ReactNode }) {
return <p className="text-sm text-gray-600 dark:text-gray-300">{children}</p>;
}