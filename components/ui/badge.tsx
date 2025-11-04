import { ReactNode } from "react";
export function Badge({ children }: { children: ReactNode }) {
return <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-200">{children}</span>;
}