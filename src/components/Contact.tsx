"use client";

import { motion } from "framer-motion";
import { DATA } from "@/lib/data";
import { Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
    return (
        <section className="container mx-auto px-4 py-24">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="mx-auto flex max-w-3xl flex-col items-center rounded-2xl border bg-card/50 p-12 text-center backdrop-blur-sm"
            >
                <h2 className="mb-6 text-3xl font-bold sm:text-4xl">Get in Touch</h2>
                <p className="mb-8 max-w-xl text-muted-foreground">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                </p>

                <div className="flex gap-6">
                    <a
                        href={DATA.social.email}
                        className="group flex items-center justify-center rounded-full bg-primary p-4 text-primary-foreground transition-transform hover:scale-110 hover:bg-primary/90"
                    >
                        <Mail className="h-6 w-6" />
                    </a>
                    <a
                        href={DATA.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center rounded-full bg-secondary p-4 text-secondary-foreground transition-transform hover:scale-110 hover:bg-secondary/80"
                    >
                        <Github className="h-6 w-6" />
                    </a>
                    <a
                        href={DATA.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center rounded-full bg-secondary p-4 text-secondary-foreground transition-transform hover:scale-110 hover:bg-secondary/80"
                    >
                        <Linkedin className="h-6 w-6" />
                    </a>
                </div>
            </motion.div>

            <footer className="mt-24 text-center text-sm text-muted-foreground">
                <p>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</p>
            </footer>
        </section>
    );
}
