"use client";

import { motion } from "framer-motion";
import { MessageSquare, PenTool, Code2, Image as ImageIcon, Mic, FileText } from "lucide-react";

const features = [
  {
    title: "AI Chat Assistant",
    description: "Engage in contextual, hyper-fast conversations with our advanced reasoning engine.",
    icon: MessageSquare,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "AI Writing",
    description: "Generate copy, emails, and essays with perfect tone and grammar instantly.",
    icon: PenTool,
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    title: "Code Generation",
    description: "Build software faster. ChatBolt writes, debugs, and explains code across 40+ languages.",
    icon: Code2,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    title: "Image Analysis",
    description: "Upload images and get instant insights, data extraction, or visual modifications.",
    icon: ImageIcon,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Voice Assistant",
    description: "Speak naturally. Real-time voice processing for hands-free AI interaction.",
    icon: Mic,
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    title: "Document Intelligence",
    description: "Summarize PDFs, extract data from spreadsheets, and query your knowledge base.",
    icon: FileText,
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Limitless Capabilities.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-text text-lg"
          >
            Everything you need to supercharge your workflow, elegantly packed into one platform.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6 border border-border/50 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-muted-text leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
