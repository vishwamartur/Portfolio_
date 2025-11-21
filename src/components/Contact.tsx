"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Coffee } from "lucide-react";
import Link from "next/link";

export default function Contact() {
    return (
        <section className="py-32 px-4 md:px-12 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
                    <div>
                        <span className="font-mono text-sm text-gray-500 mb-8 block">02 / CONTACT</span>
                        <h2 className="font-heading text-5xl md:text-7xl font-bold text-white tracking-tighter">
                            LET'S<br />TALK
                        </h2>
                    </div>

                    <div className="flex flex-col justify-end items-start gap-6">
                        <Link
                            href="mailto:vishwamartur@gmail.com"
                            className="text-2xl md:text-3xl text-gray-400 hover:text-white transition-colors border-b border-white/10 hover:border-white pb-2"
                        >
                            vishwamartur@gmail.com
                        </Link>
                        <div className="flex gap-6 mt-8">
                            <Link href="https://www.linkedin.com/in/vishwa-martur/" className="text-gray-500 hover:text-white transition-colors">LINKEDIN</Link>
                            <Link href="https://github.com/vishwamartur" className="text-gray-500 hover:text-white transition-colors">GITHUB</Link>
                            <Link href="https://ko-fi.com/J3J318YCHL" className="text-gray-500 hover:text-white transition-colors">KO-FI</Link>
                        </div>
                    </div>
                </div>

                <footer className="flex justify-between items-end border-t border-white/10 pt-8">
                    <div className="font-mono text-xs text-gray-600">
                        © 2025 VISHWANATH MARTUR
                    </div>
                    <div className="font-mono text-xs text-gray-600 text-right">
                        BENGALURU, INDIA<br />
                        LOCAL TIME: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </div>
                </footer>
            </div>
        </section>
    );
}
