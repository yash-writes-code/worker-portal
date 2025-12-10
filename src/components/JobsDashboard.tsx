// src/components/JobsDashboard.tsx

import React, { useState } from "react";
import { Filter, Clock } from "lucide-react";
import { JobCard } from "@/components/JobCard";
import { HappyCodeModal } from "./HappyCodeModal";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Job } from "@/types"; // Make sure to import the Job type from your central types file

// The local Job interface has been removed to avoid conflicts.

interface JobsDashboardProps {
  ongoingJob: Job | null;
  jobHistory: Job[];
  onCompleteJob: (jobId: string) => void;
  workerStatus: "idle" | "receiving-request" | "in-progress";
}

export function JobsDashboard({ ongoingJob, jobHistory, onCompleteJob, workerStatus }: JobsDashboardProps) {
  const [filter, setFilter] = useState<"completed" | "rejected">("completed");
  const [happyCodeModal, setHappyCodeModal] = useState({ isOpen: false, jobId: "", customerName: "" });

  const filteredHistory = jobHistory.filter(job => job.status === filter);
  const completedCount = jobHistory.filter(j => j.status === 'completed').length;
  const rejectedCount = jobHistory.filter(j => j.status === 'rejected').length;

  const handleOpenCompleteModal = (jobId: string) => {
    const job = ongoingJob;
    if (job) {
      setHappyCodeModal({ isOpen: true, jobId, customerName: job.customerName });
    }
  };

  const handleHappyCodeSuccess = (jobId: string) => {
    onCompleteJob(jobId);
    setHappyCodeModal({ isOpen: false, jobId: "", customerName: "" });
  };

  return (
    <div className="space-y-6 p-4 md:p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold">Worker Dashboard</h1>

      {/* Current Status Section */}
      <Card>
        <CardHeader>
          <CardTitle>Current Status</CardTitle>
        </CardHeader>
        <CardContent>
          {ongoingJob ? (
            <div>
              <h3 className="text-lg font-semibold mb-2">Ongoing Job</h3>
              {/* This call now works perfectly */}
              <JobCard job={ongoingJob} onCompleteJob={handleOpenCompleteModal} />
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-gray-100">
                {workerStatus === 'receiving-request' ? 'Incoming Job Request...' : 'Waiting for new jobs...'}
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">You are currently online and available.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Job History Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" /> Job History
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filter === 'completed' ? 'default' : 'outline'}
              onClick={() => setFilter('completed')}
              className="flex items-center gap-3 text-base"
            >
              Completed 
              <span className={`px-2.5 py-1 rounded-full text-sm font-bold ${filter === 'completed' ? 'bg-white text-blue-600 dark:bg-blue-200 dark:text-blue-800' : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200'}`}>
                {completedCount}
              </span>
            </Button>
            
            <Button
              variant={filter === 'rejected' ? 'default' : 'outline'}
              onClick={() => setFilter('rejected')}
              className="flex items-center gap-3 text-base"
            >
              Rejected 
              <span className={`px-2.5 py-1 rounded-full text-sm font-bold ${filter === 'rejected' ? 'bg-white text-blue-600 dark:bg-blue-200 dark:text-blue-800' : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200'}`}>
                {rejectedCount}
              </span>
            </Button>
          </div>
          <div className="space-y-4">
            {filteredHistory.length > 0 ? (
              // This call also works perfectly now
              filteredHistory.map(job => <JobCard key={job.id} job={job} />)
            ) : (
              <div className="text-center py-8 text-gray-500">
                No {filter} jobs to show.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <HappyCodeModal
        isOpen={happyCodeModal.isOpen}
        onClose={() => setHappyCodeModal({ isOpen: false, jobId: "", customerName: "" })}
        jobId={happyCodeModal.jobId}
        customerName={happyCodeModal.customerName}
        onSuccess={handleHappyCodeSuccess}
      />
    </div>
  );
}