import { CheckCircle, DollarSign, Star, Clock, TrendingUp, Target } from "lucide-react";
import { PerformanceCard } from "@/components/PerformanceCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface PerformanceData {
  jobsCompletedThisWeek: number;
  jobsCompletedThisMonth: number;
  totalEarnings: number;
  averageRating: number;
  slaCompliance: number;
  avgResolutionTime: number;
}

interface PerformanceDashboardProps {
  data: PerformanceData;
}

export function PerformanceDashboard({ data }: PerformanceDashboardProps) {
  const slaTarget = 90; // 90% SLA target
  const earningsTarget = 20000; // Monthly target

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Performance Dashboard</h1>
        <p className="text-muted-foreground">
          Track your job completion, earnings, and customer satisfaction
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <PerformanceCard
          title="Jobs This Week"
          value={data.jobsCompletedThisWeek}
          description="✅ Great progress!"
          icon={CheckCircle}
          trend="up"
        />
        
        <PerformanceCard
          title="Jobs This Month"
          value={data.jobsCompletedThisMonth}
          description={`${data.jobsCompletedThisMonth} jobs completed`}
          icon={TrendingUp}
          trend="neutral"
        />
        
        <PerformanceCard
          title="Monthly Earnings"
          value={`₹${data.totalEarnings.toLocaleString()}`}
          description={`Target: ₹${earningsTarget.toLocaleString()}`}
          icon={DollarSign}
          trend={data.totalEarnings >= earningsTarget ? "up" : "neutral"}
        />
        
        <PerformanceCard
          title="Average Rating"
          value={`${data.averageRating}/5`}
          description="⭐ Excellent service!"
          icon={Star}
          trend="up"
        />
        
        <PerformanceCard
          title="SLA Compliance"
          value={`${data.slaCompliance}%`}
          description={data.slaCompliance >= slaTarget ? "✅ On track" : "⚠️ Need improvement"}
          icon={Target}
          trend={data.slaCompliance >= slaTarget ? "up" : "down"}
        />
        
        <PerformanceCard
          title="Avg Resolution Time"
          value={`${data.avgResolutionTime}hrs`}
          description="Target: 48hrs"
          icon={Clock}
          trend={data.avgResolutionTime <= 48 ? "up" : "down"}
        />
      </div>

      {/* Detailed Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>SLA Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Current SLA Compliance</span>
                <span className={data.slaCompliance >= slaTarget ? "text-success" : "text-warning"}>
                  {data.slaCompliance}%
                </span>
              </div>
              <Progress value={data.slaCompliance} className="h-3" />
              <p className="text-xs text-muted-foreground mt-2">
                Target: {slaTarget}% | You must resolve jobs within 48 hours
              </p>
            </div>
            
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium text-sm mb-2">SLA Guidelines:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• High Priority: Resolve within 24 hours</li>
                <li>• Medium Priority: Resolve within 36 hours</li>
                <li>• Low Priority: Resolve within 48 hours</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Earnings Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Monthly Target</span>
                <span>₹{data.totalEarnings.toLocaleString()} / ₹{earningsTarget.toLocaleString()}</span>
              </div>
              <Progress value={(data.totalEarnings / earningsTarget) * 100} className="h-3" />
              <p className="text-xs text-muted-foreground mt-2">
                {data.totalEarnings >= earningsTarget 
                  ? "🎉 Target achieved!"
                  : `₹${(earningsTarget - data.totalEarnings).toLocaleString()} remaining to reach target`
                }
              </p>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium text-sm mb-2">Earnings Breakdown:</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div className="flex justify-between">
                  <span>Base pay per job:</span>
                  <span>₹300-500</span>
                </div>
                <div className="flex justify-between">
                  <span>Performance bonus:</span>
                  <span>Up to ₹100</span>
                </div>
                <div className="flex justify-between">
                  <span>High rating bonus:</span>
                  <span>₹50</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Feedback Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Feedback Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-success/10 rounded-lg">
              <div className="text-2xl font-bold text-success">
                {Math.round((data.averageRating / 5) * 100)}%
              </div>
              <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
            </div>
            
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold">
                {data.jobsCompletedThisMonth}
              </div>
              <div className="text-sm text-muted-foreground">Reviews Received</div>
            </div>
            
            <div className="text-center p-4 bg-warning/10 rounded-lg">
              <div className="text-2xl font-bold text-warning">
                {Math.max(0, Math.round((100 - data.slaCompliance) / 10))}
              </div>
              <div className="text-sm text-muted-foreground">Complaints This Month</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}