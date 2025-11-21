"use client";

import { motion } from "framer-motion";

const skills = [
    "Next.js", "React", "Three.js", "TypeScript",
    "Tailwind", "Node.js", "MongoDB", "Git"
];

export default function About() {
    return (
        <section className="py-32 px-4 md:px-12 relative z-10 border-b border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                    <span className="font-mono text-sm text-gray-500 mb-8 block">01 / ABOUT</span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
                        Building digital products with a focus on <span className="text-gray-500">performance</span> and <span className="text-gray-500">aesthetics</span>.
                    </h2>
                </div>

                <div className="pt-8 md:pt-20">
                    <p className="text-lg text-gray-400 font-light leading-relaxed mb-12">
                        I am a Full Stack Developer based in Bengaluru. I combine technical precision with design sensibilities to create software that feels human.
                        Currently focused on the React ecosystem and 3D web experiences.
                    </p>

                    <div>
                        <span className="font-mono text-xs text-gray-600 block mb-6">TECHNOLOGIES</span>
                        <div className="flex flex-wrap gap-x-8 gap-y-4">
                            {skills.map((skill, index) => (
                                <span key={index} className="text-white font-medium border-b border-white/10 pb-1">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
