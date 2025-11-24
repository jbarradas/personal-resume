"use client";

import { motion } from "framer-motion";
import { DATA } from "@/lib/data";
import { Calendar, MapPin, Briefcase } from "lucide-react";

export function Experience() {
    return (
        <section className="container mx-auto px-4 py-24">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="mb-12 text-center text-4xl font-bold tracking-tight sm:text-5xl"
            >
                Experience
            </motion.h2>

            <div className="relative mx-auto max-w-4xl">
                {/* Vertical Line */}
                <div className="absolute left-0 top-0 h-full w-px bg-border md:left-1/2" />

                <div className="space-y-12">
                    {DATA.experience.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative flex flex-col gap-8 md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-5px] top-0 h-3 w-3 rounded-full bg-primary ring-4 ring-background md:left-1/2 md:-ml-1.5" />

                            {/* Content Card */}
                            <div className="ml-8 w-full md:ml-0 md:w-1/2 md:px-8">
                                <div className="group relative overflow-hidden rounded-xl border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg">
                                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 transition-opacity group-hover:opacity-100" />

                                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="text-xl font-bold">{item.role}</h3>
                                        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                                            {item.dates}
                                        </span>
                                    </div>

                                    <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                                        <Briefcase className="h-4 w-4" />
                                        <span>{item.company}</span>
                                    </div>

                                    <p className="mb-4 text-muted-foreground">{item.description}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {item.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-md border bg-background/50 px-2 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Empty space for the other side of the timeline */}
                            <div className="hidden w-1/2 md:block" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
