import { GithubProfile } from "@/lib/github";
import { Card, CardContent } from "@/components/ui/Card";
import { MapPin, Link as LinkIcon, Building2, Calendar, Users, Briefcase } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

export function ProfileCard({ profile }: { profile: GithubProfile }) {
  return (
    <Card className="overflow-hidden border-transparent hover:border-primary/20 transition-all duration-300">
      <div className="h-32 bg-gradient-to-r from-primary/80 to-accent/80 w-full relative">
        <div className="absolute -bottom-16 left-6 rounded-full border-4 border-background overflow-hidden h-32 w-32 bg-white shadow-xl">
          <Image
            src={profile.avatar_url}
            alt={profile.login}
            width={128}
            height={128}
            className="object-cover"
            priority
          />
        </div>
      </div>
      
      <CardContent className="pt-20 pb-8 px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{profile.name || profile.login}</h1>
            <a 
              href={`https://github.com/${profile.login}`} 
              target="_blank" 
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-lg"
            >
              @{profile.login}
            </a>
          </div>
          
          <div className="flex gap-4 p-3 bg-muted/50 rounded-xl border border-border/50">
            <div className="flex flex-col items-center px-4 border-r border-border/50">
              <span className="text-xl font-bold text-foreground">{profile.public_repos}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold gap-1 flex items-center"><Briefcase className="w-3 h-3"/> Repos</span>
            </div>
            <div className="flex flex-col items-center px-4 border-r border-border/50">
              <span className="text-xl font-bold text-foreground">{profile.followers}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold gap-1 flex items-center"><Users className="w-3 h-3"/> Followers</span>
            </div>
            <div className="flex flex-col items-center px-4">
              <span className="text-xl font-bold text-foreground">{profile.following}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Following</span>
            </div>
          </div>
        </div>

        {profile.bio && (
          <p className="mt-6 text-base text-foreground/90 max-w-2xl leading-relaxed">
            {profile.bio}
          </p>
        )}

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6">
          {profile.company && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Building2 className="mr-2 h-4 w-4 shrink-0 text-primary/70" />
              <span className="truncate">{profile.company}</span>
            </div>
          )}
          {profile.location && (
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="mr-2 h-4 w-4 shrink-0 text-accent/70" />
              <span className="truncate">{profile.location}</span>
            </div>
          )}
          {profile.blog && (
            <div className="flex items-center text-sm text-muted-foreground">
              <LinkIcon className="mr-2 h-4 w-4 shrink-0 text-blue-500/70" />
              <a href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noreferrer" className="truncate hover:underline hover:text-primary transition-colors">
                {profile.blog}
              </a>
            </div>
          )}
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="mr-2 h-4 w-4 shrink-0 text-purple-500/70" />
            <span>Joined {format(new Date(profile.created_at), "MMMM yyyy")}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
