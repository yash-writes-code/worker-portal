export interface Job {
  id: string;
  customerName: string;
  address: string;
  appliance: string;
  issue: string;
  timeSlot: string;
  status: "in-progress" | "completed" | "rejected" | "pending"; // pending is used for new requests
  priority: "high" | "medium" | "low";
  rejectionReason?: string;
}

export interface PerformanceData {
  jobsCompletedThisWeek: number;
  jobsCompletedThisMonth: number;
  totalEarnings: number;
  averageRating: number;
  slaCompliance: number;
  avgResolutionTime: number;
}
