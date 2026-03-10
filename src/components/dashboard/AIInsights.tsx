import { GithubProfile, GithubRepo, LanguageStat } from "@/lib/github";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Sparkles, CheckCircle2, TrendingUp, Lightbulb } from "lucide-react";

export function AIInsights({ profile, repos, languages }: { profile: GithubProfile, repos: GithubRepo[], languages: LanguageStat[] }) {
  
  const generateInsights = () => {
    const insights = [];
    const originalRepos = repos.filter(r => !r.fork);
    const reposWithDescription = originalRepos.filter(r => r.description !== null && r.description.length > 10);
    const hasManyLanguages = languages.length > 5;
    
    // Evaluate Profile Completion
    if (!profile.bio || !profile.location || !profile.blog) {
      insights.push({
        type: "improvement",
        title: "Complete Your Profile Information",
        description: "Add a bio, location, and personal website link to make your profile stand out more to recruiters and collaborators.",
        icon: Lightbulb,
        color: "text-amber-500",
        bg: "bg-amber-500/10"
      });
    } else {
      insights.push({
        type: "praise",
        title: "Strong Profile Presentation",
        description: "Your public profile is well-documented with a bio and links, showing a high level of professionalism.",
        icon: CheckCircle2,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
      });
    }

    // Evaluate Repository Documentation
    if (originalRepos.length > 0 && reposWithDescription.length / originalRepos.length < 0.6) {
      insights.push({
        type: "improvement",
        title: "Improve Repository Documentation",
        description: `${originalRepos.length - reposWithDescription.length} of your repositories lack detailed descriptions. Adding 'About' details and READMEs drastically improves visibility.`,
        icon: TrendingUp,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
      });
    }

    // Evaluate Language Diversity
    if (!hasManyLanguages && originalRepos.length > 10 && languages.length > 0) {
      insights.push({
        type: "improvement",
        title: `Expand Beyond ${languages[0].name}`,
        description: "You have strong specialization, but exploring a modern language outside your main stack can demonstrate adaptability.",
        icon: Sparkles,
        color: "text-purple-500",
        bg: "bg-purple-500/10"
      });
    } else if (hasManyLanguages) {
      insights.push({
        type: "praise",
        title: "Excellent Tech Diversity",
        description: "You are actively using multiple programming languages, demonstrating versatility as a developer.",
        icon: CheckCircle2,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
      });
    }

    // Stars / Engagement Check
    const totalStars = originalRepos.reduce((acc, curr) => acc + curr.stargazers_count, 0);
    if (totalStars > 50) {
      insights.push({
        type: "praise",
        title: "High Community Engagement",
        description: `Your repositories have accumulated ${totalStars} stars, a strong indicator of community interest in your open-source work.`,
        icon: Sparkles,
        color: "text-primary",
        bg: "bg-primary/10"
      });
    } else if (originalRepos.length > 5) {
      insights.push({
        type: "improvement",
        title: "Highlight Your Top Projects",
        description: "Consider pinning your best 6 repositories to your profile layout to draw attention and increase stars.",
        icon: Lightbulb,
        color: "text-amber-500",
        bg: "bg-amber-500/10"
      });
    }

    return insights.slice(0, 4); // Show top 4 insights
  };

  const insights = generateInsights();

  return (
    <Card className="h-full border-border/50 bg-gradient-to-br from-card to-card/50">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" />
          AI Portfolio Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className="flex gap-4 p-4 rounded-xl border border-border/40 bg-card hover:bg-muted/30 transition-colors">
              <div className={`mt-0.5 shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${insight.bg}`}>
                <Icon className={`w-5 h-5 ${insight.color}`} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">{insight.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {insight.description}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
