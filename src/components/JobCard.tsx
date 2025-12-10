// src/components/JobCard.tsx

import React from "react";
import { Job } from "@/types"; // Assuming your Job type is in a central file like src/types/index.ts

// Mock UI Components to keep the file self-contained for the example
const Card = ({ className = '', children }: { className?: string, children: React.ReactNode }) => (
  <div className={`bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm ${className}`}>
    {children}
  </div>
);
const CardContent = ({ className = '', children }: { className?: string, children: React.ReactNode }) => <div className={`p-4 ${className}`}>{children}</div>;
const Button = ({ className = '', children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { size?: string }) => (
  <button className={`px-4 py-2 rounded-md transition-colors ${className}`} {...props}>
    {children}
  </button>
);

// --- Component Definition ---

interface JobCardProps {
  job: Job;
  /** This function is now optional. Pass it only for ongoing jobs. */
  onCompleteJob?: (jobId: string) => void;
}

export const JobCard = ({ job, onCompleteJob }: JobCardProps) => {
    const statusClasses: { [key: string]: string } = {
        'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
        completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
        // 'pending' is not needed here as this card is used in the dashboard, not the request modal
    };
    const priorityClasses: { [key: string]: string } = {
        high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
        medium: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
        low: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };

    return (
        <Card>
            <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1 flex-grow">
                    <div className="flex items-center gap-2">
                        <h4 className="font-bold text-lg">{job.appliance}</h4>
                        <span className={`px-2 py-0.5 text-xs font-semibold rounded-full capitalize ${priorityClasses[job.priority]}`}>
                            {job.priority} Priority
                        </span>
                    </div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{job.issue}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{job.customerName}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{job.address}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold">{job.timeSlot}</p>
                    
                    {/* Display rejection reason if the job was rejected */}
                    {job.status === 'rejected' && job.rejectionReason && (
                        <p className="text-xs text-red-600 dark:text-red-400 pt-1 italic">
                            <strong>Reason:</strong> {job.rejectionReason}
                        </p>
                    )}
                </div>
                <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${statusClasses[job.status]}`}>
                        {job.status.replace('-', ' ')}
                    </span>
                    
                    {/* Only show the "Complete Job" button if the job is in progress AND the function is provided */}
                    {job.status === 'in-progress' && onCompleteJob && (
                        <Button
                            onClick={() => onCompleteJob(job.id)}
                            size="sm"
                            className="bg-green-500 text-white hover:bg-green-600 w-full sm:w-auto mt-2"
                        >
                            Complete Job
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};