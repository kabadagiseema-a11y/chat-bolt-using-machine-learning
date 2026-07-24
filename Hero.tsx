"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Terminal, ArrowRight, Play } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-bold leading-tight tracking-tighter">
              AI That Works at the <span className="text-gradient">Speed of Thought.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg text-muted-text max-w-xl leading-relaxed">
              Build, create, analyze, and automate with ChatBolt—your intelligent AI assistant designed for individuals, teams, and enterprises.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 bg-primary text-black font-semibold px-8 py-4 rounded-full hover:bg-primary/90 transition-all glow shadow-[0_0_20px_rgba(0,229,168,0.3)]">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="flex items-center gap-2 bg-surface/50 text-white font-medium px-8 py-4 rounded-full border border-border hover:bg-surface transition-all">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-6 pt-4">
              {["GPT-powered", "Secure", "Fast Responses", "API Ready"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-sm text-muted-text">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] rounded-2xl border border-border/50 bg-surface/30 backdrop-blur-3xl overflow-hidden shadow-2xl"
          >
            {/* Mock Dashboard UI */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent" />
            <div className="flex flex-col h-full relative z-10 p-4">
              <div className="flex items-center gap-2 mb-6 border-b border-border/50 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              
              <div className="flex-1 flex flex-col gap-4">
                <div className="self-end bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%] text-sm">
                  Write a python script to analyze our weekly sales data and generate a chart.
                </div>
                
                <div className="self-start bg-surface border border-border/50 px-4 py-3 rounded-2xl rounded-tl-sm max-w-[90%] flex flex-col gap-3">
                  <p className="text-sm text-muted-text">I've generated the python script using pandas and matplotlib.</p>
                  <div className="bg-black/50 rounded-lg p-3 font-mono text-xs text-secondary overflow-hidden">
                    <div className="flex items-center gap-2 text-muted-text mb-2 pb-2 border-b border-border/30">
                      <Terminal className="w-3 h-3" />
                      script.py
                    </div>
                    <code>
                      <span className="text-accent">import</span> pandas <span className="text-accent">as</span> pd<br/>
                      <span className="text-accent">import</span> matplotlib.pyplot <span className="text-accent">as</span> plt<br/>
                      <br/>
                      df = pd.read_csv(<span className="text-[#00E5A8]">'sales.csv'</span>)<br/>
                      df.plot(kind=<span className="text-[#00E5A8]">'bar'</span>, x=<span className="text-[#00E5A8]">'Date'</span>, y=<span className="text-[#00E5A8]">'Revenue'</span>)<br/>
                      plt.show()
                    </code>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30 rounded-xl blur opacity-30" />
                <div className="relative bg-surface/80 border border-border/50 rounded-xl p-3 flex items-center">
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary" 
                      initial={{ width: "0%" }}
                      animate={{ width: "45%" }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                    />
                  </div>
                  <span className="text-xs text-muted-text ml-3">ChatBolt is typing...</span>
                </div>
              </div>
            </div>
            
            {/* Floating Orbs */}
            <motion.div 
              animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -right-10 w-32 h-32 bg-secondary/30 rounded-full blur-3xl pointer-events-none"
            />
            <motion.div 
              animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 -left-10 w-40 h-40 bg-accent/30 rounded-full blur-3xl pointer-events-none"
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
