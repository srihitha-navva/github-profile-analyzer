import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { RepoStats } from "@/components/dashboard/RepoStats";
import { LanguageChart } from "@/components/dashboard/LanguageChart";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { ContributionGraph } from "@/components/dashboard/ContributionGraph";
import { Button } from "@/components/ui/Button";
import { 
  getProfile, 
  getRepositories, 
  getLanguageStats, 
  getRepositoryStats,
  getContributions 
} from "@/lib/github";

export default async function DashboardPage({ params }: { params: Promise<{ username: string }> }) {
  const resolvedParams = await params;
  const { username } = resolvedParams;

  try {
    // Parallel data fetching for performance
    const [profile, repos, contributions] = await Promise.all([
      getProfile(username),
      getRepositories(username).catch(() => [] as any[]),
      getContributions(username)
    ]);

    const languageStats = await getLanguageStats(repos);
    const repoStats = getRepositoryStats(repos);

    return (
      <main className="min-h-screen pb-20">
        <header className="sticky top-0 w-full p-4 md:px-8 border-b border-border/50 bg-background/80 backdrop-blur-md z-50 flex justify-between items-center transition-all">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Search
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-bold tracking-tight hidden sm:flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </div>
              GitInsight
            </span>
            <ThemeToggle />
          </div>
        </header>

        <div className="container mx-auto px-4 md:px-8 max-w-7xl mt-8 md:mt-12 space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-8">
          
          <ProfileCard profile={profile} />

          <RepoStats stats={repoStats} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col h-[450px]">
              <LanguageChart stats={languageStats} />
            </div>
            <div className="flex flex-col h-[450px]">
              <AIInsights profile={profile} repos={repos} languages={languageStats} />
            </div>
          </div>

          <div className="mt-8">
            <ContributionGraph data={contributions} />
          </div>

        </div>
      </main>
    );

  } catch (error: any) {
    if (error.message === 'RateLimit') {
      return (
        <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center space-y-6">
          <div className="w-20 h-20 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold">API Rate Limit Exceeded</h1>
          <p className="text-muted-foreground max-w-md text-lg">
            GitHub&apos;s public API allows 60 requests per hour. You have temporarily hit this limit.
          </p>
          <p className="text-sm text-muted-foreground max-w-md">
            Please try again later. Alternatively, you can add a Personal Access Token in your environment variables to receive 5000 requests per hour.
          </p>
          <Link href="/">
            <Button size="lg" className="mt-4">Return Home</Button>
          </Link>
        </main>
      );
    }
    
    // If getting the profile fails for another reason (e.g. 404 Not Found)
    notFound();
  }
}
