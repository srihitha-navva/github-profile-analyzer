"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Github } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function Hero() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      router.push(`/dashboard/${username.trim()}`);
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px] mix-blend-screen" />
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-accent/20 blur-[120px] mix-blend-screen" />
      </div>

      <div className="container px-4 md:px-6 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center space-y-8"
        >
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Github className="mr-2 h-4 w-4" />
            <span>Discover your developer identity</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
            GitHub Portfolio <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Analyzer
            </span>
          </h1>

          <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-lg sm:leading-8">
            Analyze your GitHub profile and discover insights about your coding journey.
            Get detailed statistics, language breakdowns, and AI-powered recommendations.
          </p>

          <div className="w-full max-w-md mx-auto mt-8">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Github className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter GitHub username..."
                  className="pl-10 h-14 text-base rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-sm border-primary/20 focus-visible:ring-primary/50"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg" className="h-14 rounded-2xl px-8 text-base shadow-xl shadow-primary/20 font-semibold gap-2">
                Analyze Profile
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
