import "@/styles/globals.css";
import { ReactNode } from "react";
import { Navbar } from "@/components/navbar";


export const metadata = {
title: "Terminology Micro‑service Demo",
description: "Smart India Hackathon – NAMASTE ↔ ICD‑11 prototype",
};


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="en" suppressHydrationWarning>
<body>
<Navbar />
<main className="py-8">
{children}
</main>
</body>
</html>
);
}