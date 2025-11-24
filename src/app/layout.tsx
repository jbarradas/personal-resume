import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "João Barradas | Frontend Developer",
    description: "Frontend Developer specialized in React, TypeScript, and Next.js.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={cn(outfit.className, "min-h-screen antialiased selection:bg-blue-500/30")}>
                {children}
            </body>
        </html>
    );
}
