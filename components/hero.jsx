"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Target,
  Brain,
  ShieldCheck,
  Zap,
  Layers,
  ChevronRight,
} from "lucide-react";

const HeroSection = () => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  const careerNodes = [
    {
      id: "discovery",
      label: "Career Compatibility",
      metric: "98% Match",
      subText: "Software Engineer / Product Architect",
      color: "from-blue-500 to-indigo-500",
      icon: Target,
    },
    {
      id: "simulation",
      label: "5-Year Trajectory",
      metric: "₹24L EST.",
      subText: "Tech Lead & System Architect",
      color: "from-emerald-500 to-teal-500",
      icon: TrendingUp,
    },
    {
      id: "skills",
      label: "Skill Gap Analysis",
      metric: "3 Gaps Identified",
      subText: "System Design, Microservices, CI/CD",
      color: "from-amber-500 to-orange-500",
      icon: Brain,
    },
    {
      id: "readiness",
      label: "Placement Readiness",
      metric: "Top 2% Candidate",
      subText: "ATS Resume 94/100 • 8 Mock Interviews",
      color: "from-purple-500 to-pink-500",
      icon: ShieldCheck,
    },
  ];

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Auto-cycle through nodes if user doesn't hover
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNodeIndex((prev) => (prev + 1) % careerNodes.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [careerNodes.length]);

  const activeNode = careerNodes[activeNodeIndex];
  const ActiveNodeIcon = activeNode.icon;

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden px-4 pb-16 pt-28 md:pb-24 md:pt-40 lg:pt-44"
    >
      {/* Spotlight Background Effect */}
      {mounted && (
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 gpu-accelerated"
          style={{
            background: `radial-gradient(650px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.07), transparent 45%)`,
          }}
        />
      )}

      {/* Atmospheric Ambient Lights */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-primary/10 blur-[100px] md:h-[450px] md:w-[450px]" />
        <div className="absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-accent/10 blur-[100px] md:h-[400px] md:w-[400px]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Left Column: Headlines & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-7 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-md lg:mx-0 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            <span>AI Student Career Operating System</span>
          </motion.div>

          <h1 className="font-display text-[2.75rem] font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.75rem]">
            Your Career Isn&apos;t A Guess.
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground/90 to-primary pb-2">
              Build It With Intelligence.
            </span>
          </h1>

          <p className="mx-auto max-w-[620px] leading-relaxed text-muted-foreground md:text-xl lg:mx-0 font-normal">
            CareerPilot AI empowers students to discover matching paths, analyze real-time skill gaps, simulate 5-year trajectories, and master placement interviews.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto h-13 px-8 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all rounded-full group"
              >
                <span>Start Your Career Journey</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/career-simulator" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-13 px-8 text-base border-border bg-card/60 hover:bg-card/95 hover:border-primary/40 transition-all rounded-full"
              >
                Explore Simulator
              </Button>
            </Link>
          </div>

          {/* Metrics Grid */}
          <div className="mx-auto grid max-w-md grid-cols-3 gap-3.5 lg:mx-0 pt-4">
            <div className="rounded-2xl border border-border/80 bg-card/60 px-4 py-3.5 text-center backdrop-blur-xl transition-all hover:border-primary/40 lg:text-left shadow-sm">
              <p className="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                98%
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground font-medium">
                Skill Match Rate
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card/60 px-4 py-3.5 text-center backdrop-blur-xl transition-all hover:border-primary/40 lg:text-left shadow-sm">
              <p className="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                50+
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground font-medium">
                Industries Covered
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card/60 px-4 py-3.5 text-center backdrop-blur-xl transition-all hover:border-primary/40 lg:text-left shadow-sm">
              <p className="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                24/7
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground font-medium">
                AI Coach Active
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Career Flight Control System HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-border/80 bg-card/70 p-6 md:p-8 shadow-2xl backdrop-blur-2xl"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-6 border-b border-border/60">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-display tracking-tight text-foreground">
                  Career Intelligence Flight Control
                </h3>
                <p className="text-xs text-muted-foreground">
                  Real-time Candidate Telemetry & Analysis
                </p>
              </div>
            </div>
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 text-xs">
              <span className="mr-1.5 h-2 w-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
              Live Simulation
            </Badge>
          </div>

          {/* Active Node Display Banner */}
          <div className="my-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-primary/30 bg-primary/5 p-5 relative overflow-hidden"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-xs uppercase tracking-wider text-primary font-semibold">
                      {activeNode.label}
                    </span>
                    <div className="text-3xl font-bold font-display tracking-tight text-foreground">
                      {activeNode.metric}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activeNode.subText}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 border border-primary/30 text-primary">
                    <ActiveNodeIcon className="h-5 w-5" />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Node Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {careerNodes.map((node, index) => {
              const NodeIcon = node.icon;
              const isActive = index === activeNodeIndex;
              return (
                <button
                  key={node.id}
                  onClick={() => setActiveNodeIndex(index)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-300 ${
                    isActive
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border/60 bg-card/40 hover:bg-card/80 hover:border-border"
                  }`}
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    <NodeIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {node.label}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {node.metric}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer Status Bar */}
          <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              Gemini 2.5 Flash Engine Connected
            </span>
            <Link
              href="/career-simulator"
              className="text-primary hover:underline font-medium inline-flex items-center gap-1"
            >
              Full Visualizer
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
