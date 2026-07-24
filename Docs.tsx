"use client";

import { motion } from "framer-motion";
import { Book, Code, Key, BookOpen, Layers, History } from "lucide-react";

const docsLinks = [
  { name: "Getting Started", icon: Book },
  { name: "API Reference", icon: Code },
  { name: "SDKs", icon: Layers },
  { name: "Authentication", icon: Key },
  { name: "Examples", icon: BookOpen },
  { name: "Changelog", icon: History },
];

export default function Docs() {
  return (
    <section id="docs" className="py-24 bg-surface/20 border-y border-border/30">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Developer First.</h2>
          <p className="text-muted-text text-lg mb-10 leading-relaxed">
            Integrate ChatBolt into your own applications with our robust APIs and SDKs. Comprehensive documentation to get you shipped in minutes.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {docsLinks.map((link, i) => (
              <motion.a
                href="#"
                key={link.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl border border-border/50 hover:bg-surface hover:border-primary/50 transition-all group"
              >
                <link.icon className="w-5 h-5 text-muted-text group-hover:text-primary transition-colors" />
                <span className="text-sm font-medium text-white/80 group-hover:text-white">{link.name}</span>
              </motion.a>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative bg-black rounded-2xl border border-border/50 overflow-hidden shadow-2xl"
        >
          <div className="flex items-center px-4 py-3 border-b border-white/10 bg-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="mx-auto text-xs text-muted-text font-mono">POST /v1/chat/completions</div>
          </div>
          <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
            <span className="text-[#5B8CFF]">curl</span> <span className="text-white">-X POST</span> https://api.chatbolt.ai/v1/chat/completions \<br/>
            <span className="text-white ml-4">-H</span> <span className="text-[#00E5A8]">"Authorization: Bearer YOUR_API_KEY"</span> \<br/>
            <span className="text-white ml-4">-H</span> <span className="text-[#00E5A8]">"Content-Type: application/json"</span> \<br/>
            <span className="text-white ml-4">-d</span> <span className="text-[#8B5CF6]">'{`{`}</span><br/>
            <span className="text-white ml-8">"model":</span> <span className="text-[#00E5A8]">"chatbolt-4"</span>,<br/>
            <span className="text-white ml-8">"messages":</span> [<br/>
            <span className="text-white ml-12">{`{"role": "user", "content": "Hello!"}`}</span><br/>
            <span className="text-white ml-8">]</span><br/>
            <span className="text-[#8B5CF6]">{`}'`}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
