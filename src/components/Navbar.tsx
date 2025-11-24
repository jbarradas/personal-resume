"use client";

import { motion } from "framer-motion";
import { Home, User, Briefcase, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Home", icon: Home, href: "#" },
        { name: "Experience", icon: Briefcase, href: "#experience" },
        { name: "Contact", icon: Mail, href: "#contact" },
    ];

    return (
        <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none"
        >
            <nav
                className={cn(
                    "pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur-lg transition-all duration-300",
                    isScrolled ? "shadow-lg shadow-black/20 bg-black/40" : ""
                )}
            >
                {navItems.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        className="relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/10 hover:text-primary"
                    >
                        <item.icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{item.name}</span>
                    </a>
                ))}
            </nav>
        </motion.div>
    );
}
