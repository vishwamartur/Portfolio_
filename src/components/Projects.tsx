"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        title: "SaveFromYT",
        description: "High-performance YouTube video downloader built for speed.",
        tags: ["Next.js", "API", "Tool"],
        link: "https://savefromyt.fun",
        github: "https://github.com/vishwamartur",
        className: "md:col-span-2 bg-[#111]"
    },
    {
        title: "Portfolio 2025",
        description: "Experimental 3D portfolio with editorial aesthetics.",
        tags: ["Three.js", "R3F", "Design"],
        link: "https://github.com/vishwamartur",
        github: "https://github.com/vishwamartur",
        className: "md:col-span-1 bg-[#161616]"
    },
    {
        title: "Open Source",
        description: "Contributing to the developer ecosystem.",
        tags: ["Community", "OSS"],
        link: "https://github.com/vishwamartur",
        github: "https://github.com/vishwamartur",
        className: "md:col-span-3 bg-[#0f0f0f]"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-32 px-4 md:px-12 relative z-10 border-b border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-baseline justify-between mb-16">
                    <h2 className="font-heading text-4xl md:text-6xl font-bold text-white">
                        SELECTED<br />WORKS
                    </h2>
                    <span className="font-mono text-sm text-gray-500 hidden md:block">
                        (2024 — 2025)
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group relative p-8 rounded-xl border border-white/5 hover:border-white/20 transition-colors ${project.className}`}
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div className="flex gap-2">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="font-mono text-xs text-gray-500 border border-white/10 px-2 py-1 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <Link href={project.link} target="_blank">
                                    <ArrowUpRight className="w-6 h-6 text-white/40 group-hover:text-white transition-colors" />
                                </Link>
                            </div>

                            <div className="mt-auto">
                                <h3 className="font-heading text-2xl text-white mb-2 group-hover:underline decoration-1 underline-offset-4">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 font-light">
                                    {project.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
