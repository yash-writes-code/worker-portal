// src/data/mockData.ts

import { Job, PerformanceData } from '@/types';

/**
 * Mock data for a high-performing worker.
 * This worker is meeting or exceeding their targets.
 */
export const mockPerformanceData: PerformanceData = {
  jobsCompletedThisWeek: 11,
  jobsCompletedThisMonth: 46,
  totalEarnings: 19850,
  averageRating: 4.8,
  slaCompliance: 96, // Above the 90% target
  avgResolutionTime: 34, // Below the 48hr target
};

/**
 * Mock data for a worker who needs improvement.
 * This worker is below target in several key areas.
 */
export const mockPerformanceDataNeedsImprovement: PerformanceData = {
  jobsCompletedThisWeek: 4,
  jobsCompletedThisMonth: 29,
  totalEarnings: 11500,
  averageRating: 4.3,
  slaCompliance: 87, // Below the 90% target
  avgResolutionTime: 52, // Above the 48hr target
};

/**
 * Mock list of potential jobs.
 * Converted from KENT to LG appliances.
 */
export const mockJobs: Job[] = [
  {
    id: "job-001",
    customerName: "Anjali Sharma",
    address: "B-12, Sector 62, Noida",
    appliance: "LG PuriCare Water Purifier",
    issue: "Water flow is very slow",
    timeSlot: "10:00 AM - 12:00 PM",
    status: "pending",
    priority: "high",
  },
  {
    id: "job-002",
    customerName: "Rohan Verma",
    address: "Flat 501, Patel Nagar, Delhi",
    appliance: "LG PuriCare Air Purifier",
    issue: "Filter change indicator is blinking",
    timeSlot: "1:00 PM - 3:00 PM",
    status: "pending",
    priority: "medium",
  },
  {
    id: "job-003",
    customerName: "Priya Singh",
    address: "C-45, Lajpat Nagar, New Delhi",
    appliance: "LG PuriCare Water Purifier",
    issue: "Strange taste in water",
    timeSlot: "4:00 PM - 6:00 PM",
    status: "completed",
    priority: "high",
  },
  {
    id: "job-004",
    customerName: "Vikram Rathore",
    address: "House 112, Gurgaon Phase 3",
    appliance: "LG Dual Inverter Air Conditioner",
    issue: "Leaking water from indoor unit",
    timeSlot: "9:00 AM - 11:00 AM",
    status: "rejected",
    rejectionReason: "Customer rescheduled for tomorrow",
    priority: "medium",
  },
  {
    id: "job-005",
    customerName: "Meera Desai",
    address: "D-Block, Vasant Kunj, Delhi",
    appliance: "LG CordZero A9 Vacuum Cleaner",
    issue: "Device is not turning on",
    timeSlot: "12:00 PM - 2:00 PM",
    status: "pending",
    priority: "low",
  },
];
