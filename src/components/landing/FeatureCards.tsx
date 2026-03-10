"use client";

import { motion } from "framer-motion";
import { BarChart3, PieChart, Activity, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";

const features = [
  {
    title: "Repository Insights",
    description: "Deep dive into your most popular, starred, and forked repositories.",
    icon: BarChart3,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Language Breakdown",
    description: "Visual charts displaying the programming languages you use most.",
    icon: PieChart,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Contribution Analytics",
    description: "Track your commits, active coding days, and GitHub activity heatmap.",
    icon: Activity,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    title: "AI Portfolio Feedback",
    description: "Actionable AI-generated suggestions to improve your GitHub profile.",
    icon: Sparkles,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeatureCards() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Everything you need to showcase your work</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our comprehensive dashboard turns your raw GitHub data into a beautiful, shareable portfolio.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full border-transparent hover:border-primary/20 transition-colors bg-white/50 dark:bg-[#121214]/50">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.bg}`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
