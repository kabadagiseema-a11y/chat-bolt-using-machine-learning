"use client";

import { motion } from "framer-motion";
import { Laptop, Rocket, Building2, GraduationCap, Megaphone, Headset } from "lucide-react";

const solutions = [
  { name: "Developers", icon: Laptop, desc: "Accelerate your coding workflow with instant snippets and debugging." },
  { name: "Startups", icon: Rocket, desc: "Scale faster with AI-driven market research and automation." },
  { name: "Businesses", icon: Building2, desc: "Enterprise-grade security and team collaboration features." },
  { name: "Students", icon: GraduationCap, desc: "Learn faster with an AI tutor that explains complex concepts." },
  { name: "Marketing Teams", icon: Megaphone, desc: "Generate high-converting copy and campaign ideas in seconds." },
  { name: "Customer Support", icon: Headset, desc: "Resolve tickets instantly with intelligent AI drafting." },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 border-y border-border/30 bg-surface/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Everyone.</h2>
          <p className="text-muted-text max-w-xl text-lg">
            ChatBolt adapts to your specific needs, offering tailored tools for every industry and profession.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, i) => (
            <motion.div
              key={solution.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex gap-4 p-6 rounded-2xl border border-border/40 hover:bg-surface/60 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-border/50 group-hover:border-primary/30 transition-colors">
                <solution.icon className="w-5 h-5 text-muted-text group-hover:text-primary transition-colors" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-primary transition-colors">{solution.name}</h3>
                <p className="text-sm text-muted-text mb-3 leading-relaxed">{solution.desc}</p>
                <span className="text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Learn more &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
