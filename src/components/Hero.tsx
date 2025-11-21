"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center px-4 md:px-12 relative z-10 pt-20 border-b border-white/5">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left Column: Main Typography */}
                <div className="lg:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h1 className="font-heading text-7xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-8 text-white">
                            VISHWANATH<br />MARTUR
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col md:flex-row gap-8 md:items-end"
                    >
                        <p className="text-xl md:text-2xl text-gray-400 max-w-md font-light leading-relaxed">
                            Full Stack Developer crafting digital experiences with <span className="text-white font-medium">soul</span> and <span className="text-white font-medium">precision</span>.
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                            <span className="font-mono text-sm text-gray-500 uppercase tracking-widest">
                                Open to Work • Bengaluru
                            </span>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Technical Details / Abstract */}
                <div className="lg:col-span-4 flex flex-col justify-between h-full py-2 hidden lg:flex">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-right"
                    >
                        <span className="font-mono text-xs text-gray-600 block mb-2">CURRENT STATUS</span>
                        <span className="font-heading text-2xl text-white">FREELANCING</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="self-end"
                    >
                        <ArrowDownRight className="w-12 h-12 text-white/20" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
