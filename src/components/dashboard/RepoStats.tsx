import { GithubRepo } from "@/lib/github";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Star, GitFork, BookOpen, ExternalLink, CircleDashed } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export function RepoStats({ stats }: { stats: any }) {
  const { total, original, mostStarred, mostForked, latestRepos } = stats;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-4 lg:col-span-3">
        <Card className="bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-blue-500/20">
          <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
            <BookOpen className="w-8 h-8 text-blue-500 mb-2" />
            <p className="text-3xl font-bold">{total}</p>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Total Repos</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-500/5 to-emerald-500/5 border-green-500/20">
          <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
            <CircleDashed className="w-8 h-8 text-emerald-500 mb-2" />
            <p className="text-3xl font-bold">{original}</p>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Original Repos</p>
          </CardContent>
        </Card>
      </div>

      {/* Highlights */}
      <div className="space-y-6 lg:col-span-1">
        {mostStarred && (
          <TopRepoCard repo={mostStarred} title="Most Starred Container" icon={<Star className="w-5 h-5 text-yellow-500" />} />
        )}
        {mostForked && (
          <TopRepoCard repo={mostForked} title="Most Forked Container" icon={<GitFork className="w-5 h-5 text-primary" />} />
        )}
      </div>

      {/* Latest Repos */}
      <Card className="lg:col-span-2 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Latest Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 gap-4 mt-4">
          {latestRepos.map((repo: GithubRepo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-all hover:border-primary/30"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                    {repo.name}
                  </h4>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                {repo.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {repo.description}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span 
                      className="w-2.5 h-2.5 rounded-full" 
                      style={{ backgroundColor: "#10B981" }} 
                    />
                    {repo.language}
                  </span>
                )}
                <span>{formatDistanceToNow(new Date(repo.updated_at))} ago</span>
              </div>
            </a>
          ))}
        </CardContent>
      </Card>
      
    </div>
  );
}

function TopRepoCard({ repo, title, icon }: { repo: GithubRepo, title: string, icon: React.ReactNode }) {
  return (
    <Card className="border-border/50 hover:border-primary/20 transition-all bg-card/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <a href={repo.html_url} target="_blank" rel="noreferrer" className="block group">
          <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-1 truncate">
            {repo.name}
          </h4>
          {repo.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {repo.description}
            </p>
          )}
          <div className="flex items-center gap-3 text-sm font-medium">
            <span className="flex items-center gap-1.5 text-yellow-500">
              <Star className="w-4 h-4 fill-yellow-500" />
              {repo.stargazers_count}
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <GitFork className="w-4 h-4" />
              {repo.forks_count}
            </span>
          </div>
        </a>
      </CardContent>
    </Card>
  );
}
