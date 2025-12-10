import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PerformanceCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

export function PerformanceCard({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend = "neutral",
  className = ""
}: PerformanceCardProps) {
  const trendColors = {
    up: "text-success",
    down: "text-destructive", 
    neutral: "text-muted-foreground"
  };

  return (
    <Card className={`shadow-sm ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <h3 className="text-sm font-medium text-muted-foreground">
            {title}
          </h3>
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="space-y-1">
          <div className="text-3xl font-bold">{value}</div>
          {description && (
            <p className={`text-sm ${trendColors[trend]}`}>
              {description}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}