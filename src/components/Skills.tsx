"use client";

import { motion } from "framer-motion";

const skills = [
    { name: "React", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/react.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/nextdotjs.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/typescript.svg" },
    { name: "Redux", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/redux.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/nodedotjs.svg" },
    { name: "GraphQL", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/graphql.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/tailwindcss.svg" },
    { name: "Framer Motion", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/framer.svg" },
    { name: "React Native", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/react.svg" },
    { name: "AWS", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/amazonaws.svg" },
    { name: "GitLab", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/gitlab.svg" },
    { name: "Jest", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/jest.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/postgresql.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/mongodb.svg" },
    { name: "Prisma", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/prisma.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/figma.svg" },
    { name: "Vercel", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/vercel.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/docker.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/git.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/github.svg" },
    { name: "WebSockets", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/socketdotio.svg" },
];

export function Skills() {
    return (
        <section className="py-10 overflow-hidden bg-background/50 border-y border-white/5">
            <div className="relative flex w-full overflow-hidden">
                <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent" />
                <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent" />

                <motion.div
                    className="flex min-w-full w-max shrink-0 gap-16 py-4 px-8"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    {/* Duplicate list 4 times to ensure seamless loop on large screens */}
                    {[...skills, ...skills, ...skills, ...skills].map((skill, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center gap-4 group cursor-default"
                        >
                            <div className="relative h-12 w-12 transition-transform duration-300 group-hover:scale-110">
                                <img
                                    src={skill.icon}
                                    alt={skill.name}
                                    className="h-full w-full object-contain opacity-50 invert transition-opacity duration-300 group-hover:opacity-100"
                                />
                            </div>
                            <span className="text-sm font-medium text-muted-foreground/50 transition-colors duration-300 group-hover:text-primary">
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
