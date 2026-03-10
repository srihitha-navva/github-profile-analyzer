import axios from "axios";

const GITHUB_API_BASE = "https://api.github.com";

export interface GithubProfile {
  login: string;
  id: number;
  avatar_url: string;
  name: string | null;
  company: string | null;
  blog: string;
  location: string | null;
  email: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

export interface LanguageStat {
  name: string;
  value: number;
  color: string;
}

// Map languages to colors for the charts
const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#dea584",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Shell: "#89e051",
  Jupyter: "#DA5B0B",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
};

const getHeaders = () => {
  const headers: Record<string, string> = {};
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
};

export async function getProfile(username: string): Promise<GithubProfile> {
  const response = await fetch(`${GITHUB_API_BASE}/users/${username}`, {
    headers: getHeaders(),
    next: { revalidate: 3600 }
  });
  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error('RateLimit');
    }
    throw new Error('Profile not found');
  }
  return response.json();
}

export async function getRepositories(username: string): Promise<GithubRepo[]> {
  const response = await fetch(
    `${GITHUB_API_BASE}/users/${username}/repos?per_page=100&sort=pushed`,
    { 
      headers: getHeaders(),
      next: { revalidate: 3600 } 
    }
  );
  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error('RateLimit');
    }
    return [];
  }
  return response.json();
}

export async function getLanguageStats(repos: GithubRepo[]): Promise<LanguageStat[]> {
  const langCounts: Record<string, number> = {};
  
  repos.forEach((repo) => {
    if (repo.language && !repo.fork) {
      langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
    }
  });

  const stats = Object.entries(langCounts)
    .map(([name, value]) => ({
      name,
      value,
      color: languageColors[name] || "#" + Math.floor(Math.random() * 16777215).toString(16),
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6); // Top 6 languages

  return stats;
}

export function getRepositoryStats(repos: GithubRepo[]) {
  const originalRepos = repos.filter((r) => !r.fork);
  
  const mostStarred = [...originalRepos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
  const mostForked = [...originalRepos].sort((a, b) => b.forks_count - a.forks_count)[0];
  const latestRepos = [...originalRepos].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()).slice(0, 4);

  return {
    total: repos.length,
    original: originalRepos.length,
    mostStarred,
    mostForked,
    latestRepos,
  };
}

// Fetch real contributions from github-contributions-api
export async function getContributions(username: string) {
  try {
    const response = await fetch(`https://github-contributions-api.deno.dev/${username}.json`, {
      next: { revalidate: 3600 }
    });
    
    if (!response.ok) throw new Error("Failed to fetch contributions");
    
    const data = await response.json();
    const allDays = data.contributions.flat();
    
    let activeDays = 0;
    let currentStreak = 0;
    let longestStreak = 0;
    
    const days = allDays.map((d: any) => {
      const count = d.contributionCount;
      if (count > 0) {
        activeDays++;
        currentStreak++;
        if (currentStreak > longestStreak) longestStreak = currentStreak;
      } else {
        currentStreak = 0;
      }
      
      let level = 0;
      if (d.contributionLevel === "FIRST_QUARTILE") level = 1;
      if (d.contributionLevel === "SECOND_QUARTILE") level = 2;
      if (d.contributionLevel === "THIRD_QUARTILE") level = 3;
      if (d.contributionLevel === "FOURTH_QUARTILE") level = 4;
      
      return {
        date: d.date,
        count,
        level,
        color: d.color,
      };
    });
    
    return {
      days,
      totalCommits: data.totalContributions,
      activeDays,
      longestStreak,
    };
  } catch (error) {
    console.error("Error fetching contributions:", error);
    return { days: [], totalCommits: 0, activeDays: 0, longestStreak: 0 };
  }
}
