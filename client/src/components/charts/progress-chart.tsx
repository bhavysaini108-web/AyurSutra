interface ProgressChartProps {
  data: Array<{
    week: string;
    sessions: number;
    satisfaction: number;
  }>;
}

export default function ProgressChart({ data }: ProgressChartProps) {
  const maxSessions = Math.max(...data.map(d => d.sessions));

  return (
    <div className="h-64 flex items-end justify-between space-x-2 px-4">
      {data.map((item, index) => (
        <div key={item.week} className="flex flex-col items-center" data-testid={`chart-bar-${index}`}>
          <div 
            className="w-8 bg-primary rounded-t transition-all duration-300 hover:bg-primary/80" 
            style={{ height: `${(item.sessions / maxSessions) * 200}px` }}
          ></div>
          <span className="text-xs text-muted-foreground mt-2" data-testid={`chart-label-${index}`}>
            {item.week}
          </span>
          <span className="text-xs font-medium text-foreground" data-testid={`chart-value-${index}`}>
            {item.sessions}
          </span>
        </div>
      ))}
    </div>
  );
}
