import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Activity, Flame, CalendarClock } from "lucide-react";

export function ContributionGraph({ data }: { data: any }) {
  const { days, totalCommits, activeDays, longestStreak } = data;

  const getDayColor = (level: number) => {
    switch (level) {
      case 0: return "bg-zinc-100 dark:bg-zinc-800/50";
      case 1: return "bg-emerald-200 dark:bg-emerald-900/40";
      case 2: return "bg-emerald-400 dark:bg-emerald-700/60";
      case 3: return "bg-emerald-500 dark:bg-emerald-500/80";
      case 4: return "bg-emerald-600 dark:bg-emerald-400";
      default: return "bg-zinc-100 dark:bg-zinc-800/50";
    }
  };

  // Group days by weeks for the heatmap (7 days per column)
  const weeks = [];
  let currentWeek = [];
  for (let i = 0; i < days.length; i++) {
    currentWeek.push(days[i]);
    if (currentWeek.length === 7 || i === days.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  return (
    <Card className="h-full border-border/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          Contribution Activity (Last 12 Months)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Stats strip */}
        <div className="flex flex-wrap gap-4 mb-8 mt-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Commits</p>
              <p className="text-xl font-bold">{totalCommits}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <CalendarClock className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Active Days</p>
              <p className="text-xl font-bold">{activeDays}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Longest Streak</p>
              <p className="text-xl font-bold">{longestStreak} days</p>
            </div>
          </div>
        </div>

        {/* Heatmap Area */}
        <div className="w-full overflow-x-auto pb-4 custom-scrollbar">
          <div className="min-w-max flex flex-col gap-1 pr-4">
            <div className="flex gap-1">
              {weeks.map((week, wIndex) => (
                <div key={wIndex} className="flex flex-col gap-1">
                  {week.map((day, dIndex) => (
                    <div 
                      key={dIndex}
                      title={`${day.count} commits on ${day.date}`}
                      className={`w-[11px] h-[11px] rounded-[2px] ${getDayColor(day.level)} transition-colors hover:ring-2 hover:ring-foreground/50 hover:ring-offset-1 hover:ring-offset-background cursor-pointer`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2 w-full">
              <span>Less</span>
              <div className="flex items-center gap-1 mx-2">
                {[0, 1, 2, 3, 4].map(level => (
                  <div key={level} className={`w-[11px] h-[11px] rounded-[2px] ${getDayColor(level)}`} />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
