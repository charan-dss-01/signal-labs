import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Sparkles,
  Target,
  TrendingUp,
  Brain,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Zap,
  BookOpen,
  Award,
  Layers,
  BarChart3,
  FileCheck2,
} from "lucide-react";
import HeroSection from "@/components/hero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";
import Reveal from "@/components/ui/reveal";

export default function LandingPage() {
  const problemPoints = [
    {
      title: "Unclear Career Trajectory",
      description: "Students struggle to choose between tech roles, product paths, and specialized engineering careers without data-driven guidance.",
      icon: Target,
    },
    {
      title: "Invisible Skill Gaps",
      description: "Traditional syllabi leave major gaps between academic learning and high-paying industry requirements.",
      icon: Brain,
    },
    {
      title: "ATS Resume Rejections",
      description: "Over 75% of student resumes fail automated ATS screening before a human recruiter ever sees them.",
      icon: FileCheck2,
    },
    {
      title: "Interview Performance Anxiety",
      description: "Technical interviews require real-time system design and problem-solving practice that textbooks can't provide.",
      icon: ShieldCheck,
    },
  ];

  const corePillars = [
    {
      step: "01",
      title: "Career Intelligence & Discovery",
      description: "Analyze market demand across 50+ industries to uncover role compatibilities matched to your exact profile and skills.",
      href: "/dashboard",
      icon: Target,
    },
    {
      step: "02",
      title: "5-Year Career Simulation",
      description: "Predict your 5-year trajectory, role promotions, salary growth curves, and skill evolution before taking a job offer.",
      href: "/career-simulator",
      icon: TrendingUp,
    },
    {
      step: "03",
      title: "Real-Time Skill Gap & ATS Coach",
      description: "Compare your resume against real job descriptions to identify missing keywords and get real-time score optimization.",
      href: "/dashboard",
      icon: BarChart3,
    },
    {
      step: "04",
      title: "AI Technical & Voice Mock Interviews",
      description: "Practice company-specific interview questions with real-time scoring, confidence metrics, and constructive feedback.",
      href: "/interview",
      icon: ShieldCheck,
    },
  ];

  const journeySteps = [
    { step: "1", title: "Understand Potential", desc: "Profile assessment & industry alignment" },
    { step: "2", title: "Discover Matching Paths", desc: "AI compatibility scoring across top roles" },
    { step: "3", title: "Bridge Skill Gaps", desc: "Targeted learning roadmaps & ATS resume tuning" },
    { step: "4", title: "Master Interviews", desc: "Voice mock interviews & technical quizzes" },
    { step: "5", title: "Placement Ready", desc: "Confident application to high-growth roles" },
  ];

  return (
    <div className="relative isolate overflow-hidden min-h-screen">
      <div className="relative z-10">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. The Student Career Dilemma (Problem Statement) */}
        <section className="w-full py-16 md:py-24 relative border-t border-border/40">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <Reveal className="mx-auto mb-16 max-w-3xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                The Student Dilemma
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl text-foreground mt-3">
                Why Traditional Career Advice Fails Modern Students
              </h2>
              <p className="mt-4 text-base text-muted-foreground md:text-lg">
                The job market moves fast. Relying on guesswork and static resumes creates unnecessary placement anxiety.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1300px] mx-auto">
              {problemPoints.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <Reveal key={index} delay={index * 0.08}>
                    <Card className="h-full border-border/80 bg-card/60 hover:bg-card/95 hover:border-primary/40 transition-all duration-300 shadow-sm p-6 flex flex-col justify-between">
                      <div>
                        <div className="h-10 w-10 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center justify-center mb-4">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. The CareerPilot Ecosystem (4 Core Pillars) */}
        <section className="w-full py-16 md:py-24 bg-card/30 relative border-t border-border/40">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <Reveal className="mx-auto mb-16 max-w-3xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                The CareerPilot Operating System
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl text-foreground mt-3">
                One Integrated Platform For Your Career Growth
              </h2>
              <p className="mt-4 text-base text-muted-foreground md:text-lg">
                Four specialized modules designed to take you from candidate to top-tier placement.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1200px] mx-auto">
              {corePillars.map((pillar, index) => {
                const IconComponent = pillar.icon;
                return (
                  <Reveal key={index} delay={index * 0.1}>
                    <Card className="h-full border-border/80 bg-card/80 hover:border-primary/40 transition-all duration-300 p-8 flex flex-col justify-between shadow-sm group">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                            <IconComponent className="h-6 w-6" />
                          </div>
                          <span className="font-display text-3xl font-bold text-muted-foreground/30 font-mono">
                            {pillar.step}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-foreground mb-3 tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-base mb-6">
                          {pillar.description}
                        </p>
                      </div>
                      <Link href={pillar.href} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                        Explore Module
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Interactive Student Trajectory Flow */}
        <section className="w-full py-16 md:py-24 relative border-t border-border/40">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <Reveal className="mx-auto mb-16 max-w-3xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Your Trajectory
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl text-foreground mt-3">
                From Campus To Placement Ready
              </h2>
              <p className="mt-4 text-base text-muted-foreground md:text-lg">
                A structured 5-step journey powering student readiness.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 max-w-[1300px] mx-auto">
              {journeySteps.map((step, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <div className="rounded-2xl border border-border/80 bg-card/60 p-5 text-center flex flex-col items-center justify-between h-full shadow-sm hover:border-primary/40 transition-all">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs shadow-sm mb-4">
                      {step.step}
                    </span>
                    <h4 className="font-display text-base font-bold text-foreground mb-2">
                      {step.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Impact Metrics & FAQ */}
        <section className="w-full py-16 md:py-24 bg-card/30 relative border-t border-border/40">
          <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[900px]">
            <Reveal className="text-center mb-12">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary">
                <HelpCircle className="h-6 w-6" />
              </div>
              <h2 className="font-display text-3xl font-bold md:text-5xl text-foreground">
                Frequently Asked Questions
              </h2>
            </Reveal>

            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="rounded-2xl border border-border/80 bg-card/60 px-6 transition-all data-[state=open]:border-primary/40 data-[state=open]:bg-card/90"
                >
                  <AccordionTrigger className="py-5 text-left text-base md:text-lg font-semibold text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-muted-foreground md:text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 6. High-Impact Final CTA */}
        <section className="w-full py-20 md:py-28 relative border-t border-border/40">
          <Reveal className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[36px] border border-border bg-card/90 px-6 py-20 md:px-16 text-center relative shadow-2xl backdrop-blur-2xl">
              <div className="relative z-10 flex flex-col items-center justify-center space-y-6 max-w-3xl mx-auto">
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                  Your Future Shouldn&apos;t Be A Guess. Build It With Intelligence.
                </h2>
                <p className="text-muted-foreground md:text-lg leading-relaxed max-w-[600px]">
                  Join students mastering high-demand skills, optimizing resumes, and landing dream roles with CareerPilot AI.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                  <Link href="/dashboard">
                    <Button size="lg" className="h-13 px-8 text-base font-semibold shadow-lg shadow-primary/25 rounded-full">
                      Start Your Career Journey
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/career-simulator">
                    <Button variant="outline" size="lg" className="h-13 px-8 text-base border-border bg-card/60 hover:bg-card/95 rounded-full">
                      Explore Simulator
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
