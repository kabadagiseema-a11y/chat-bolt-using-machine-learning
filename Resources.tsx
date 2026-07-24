"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const resources = [
  { title: "Building a next-gen AI App", category: "Blog", img: "bg-gradient-to-br from-purple-500/20 to-blue-500/20" },
  { title: "Mastering Prompt Engineering", category: "Tutorials", img: "bg-gradient-to-br from-primary/20 to-green-500/20" },
  { title: "ChatBolt for Enterprise", category: "Case Studies", img: "bg-gradient-to-br from-orange-500/20 to-red-500/20" },
  { title: "AI Model Fine-tuning", category: "AI Guides", img: "bg-gradient-to-br from-cyan-500/20 to-blue-500/20" },
  { title: "ChatBolt v2.0 Released", category: "Release Notes", img: "bg-gradient-to-br from-pink-500/20 to-rose-500/20" },
  { title: "Join the Developer Discord", category: "Community", img: "bg-gradient-to-br from-indigo-500/20 to-purple-500/20" },
];

export default function Resources() {
  return (
    <section id="resources" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Learn & Connect.</h2>
            <p className="text-muted-text text-lg">Resources to help you get the most out of ChatBolt.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-primary font-medium hover:underline">
            View All <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((res, i) => (
            <motion.a
              href="#"
              key={res.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group block rounded-2xl border border-border/40 overflow-hidden bg-surface/20 hover:border-border transition-colors"
            >
              <div className={`h-40 w-full ${res.img} relative overflow-hidden flex items-center justify-center`}>
                {/* Simulated Thumbnail */}
                <div className="w-20 h-20 rounded-full bg-white/5 blur-2xl group-hover:scale-150 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">{res.category}</div>
                <h3 className="text-lg font-medium text-white/90 group-hover:text-white transition-colors">{res.title}</h3>
              </div>
            </motion.a>
          ))}
        </div>
        
        <button className="md:hidden mt-8 w-full flex justify-center items-center gap-2 text-primary font-medium p-4 border border-border rounded-xl">
          View All <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
