// src/pages/index.tsx

import { useState, useEffect } from "react";
import { WorkerLayout } from "@/components/WorkerLayout";
import { JobsDashboard } from "@/components/JobsDashboard";
import { PerformanceDashboard } from "@/components/PerformanceDashboard";
import { SOPsPage } from "@/components/SOPsPage";
import { JobRequestModal } from "@/components/JobRequestModal";
import { mockJobs } from "@/data/mockData"; // Assuming you have some initial jobs
import { Job } from "@/types";
import { mockPerformanceData } from "@/data/mockData";
// Helper to get a new, unseen job for simulation
const getNewJobRequest = (jobHistory: Job[], ongoingJob: Job | null): Job | null => {
  const allSeenIds = new Set([...jobHistory.map(j => j.id), ongoingJob?.id].filter(Boolean));
  const availableJobs = mockJobs.filter(j => !allSeenIds.has(j.id));
  if (availableJobs.length > 0) {
    return { ...availableJobs[0], status: "pending" }; // Return the first available job
  }
  return null; // No new jobs left to assign
};

const Index = () => {
  const [currentPage, setCurrentPage] = useState<"jobs" | "performance" | "sops">("jobs");
  
  // State for the new job flow
  const [workerStatus, setWorkerStatus] = useState<"idle" | "receiving-request" | "in-progress">("idle");
  const [ongoingJob, setOngoingJob] = useState<Job | null>(null);
  const [jobRequest, setJobRequest] = useState<Job | null>(null);
  const [jobHistory, setJobHistory] = useState<Job[]>(mockJobs.filter(j => j.status === 'completed'));

  // Effect to simulate receiving a new job when idle
  useEffect(() => {
    if (workerStatus === "idle") {
      const timer = setTimeout(() => {
        const newJob = getNewJobRequest(jobHistory, ongoingJob);
        if (newJob) {
          setJobRequest(newJob);
          setWorkerStatus("receiving-request");
        }
      }, 5000); // Simulate a 5-second delay before a new job pops up

      return () => clearTimeout(timer);
    }
  }, [workerStatus, jobHistory, ongoingJob]);

  const handleAcceptJob = () => {
    if (!jobRequest) return;
    setOngoingJob({ ...jobRequest, status: "in-progress" });
    setWorkerStatus("in-progress");
    setJobRequest(null);
  };

  const handleRejectJob = (reason: string) => {
    if (!jobRequest) return;
    const rejectedJob: Job = { 
      ...jobRequest, 
      status: "rejected",
      rejectionReason: reason 
    };
    setJobHistory(prev => [rejectedJob, ...prev]);
    setWorkerStatus("idle"); // Go back to waiting for jobs
    setJobRequest(null);
  };

  const handleCompleteJob = (jobId: string) => {
    if (!ongoingJob || ongoingJob.id !== jobId) return;
    const completedJob: Job = { ...ongoingJob, status: "completed" };
    setJobHistory(prev => [completedJob, ...prev]);
    setOngoingJob(null);
    setWorkerStatus("idle"); // Job done, ready for the next one
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "jobs":
        return (
          <>
            {jobRequest && workerStatus === "receiving-request" && (
              <JobRequestModal
                job={jobRequest}
                onAccept={handleAcceptJob}
                onReject={handleRejectJob}
              />
            )}
            <JobsDashboard 
              ongoingJob={ongoingJob}
              jobHistory={jobHistory}
              onCompleteJob={handleCompleteJob}
              workerStatus={workerStatus}
            />
          </>
        );
      case "performance":
        return <PerformanceDashboard data={mockPerformanceData} />;
      case "sops":
        return <SOPsPage />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <WorkerLayout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderCurrentPage()}
    </WorkerLayout>
  );
};

export default Index;