// src/components/JobRequestModal.tsx

import React, { useState, useEffect } from "react";
import { Clock, Check, X, ArrowLeft } from "lucide-react"; // Import ArrowLeft

import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface Job {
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

interface JobRequestModalProps {
  job: Job;
  onAccept: () => void;
  onReject: (reason: string) => void;
}

const REQUEST_DURATION = 120; // 2 minutes in seconds

export function JobRequestModal({ job, onAccept, onReject }: JobRequestModalProps) {
  const [countdown, setCountdown] = useState(REQUEST_DURATION);
  const [showReasonInput, setShowReasonInput] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  useEffect(() => {
    if (countdown <= 0) {
      onReject("Request timed out");
      return;
    }
    const timer = setInterval(() => {
      setCountdown(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown, onReject]);

  const progress = (countdown / REQUEST_DURATION) * 100;

  // This function is now only for the final confirmation of rejection
  const handleConfirmReject = () => {
    if (rejectionReason.trim()) {
      onReject(rejectionReason);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl animate-fade-in-up">
        <CardHeader>
          <CardTitle className="text-2xl text-center">New Job Request!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Countdown Timer */}
          <div className="space-y-2">
            <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-blue-500 transition-all duration-1000 linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-center items-center gap-2 text-lg font-mono text-gray-700 dark:text-gray-300">
              <Clock className="h-5 w-5" />
              <span>{String(Math.floor(countdown / 60)).padStart(2, '0')}:{String(countdown % 60).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Job Details */}
          <div className="border rounded-lg p-4 space-y-2 bg-gray-50 dark:bg-gray-800">
            <p><strong>Appliance:</strong> {job.appliance}</p>
            <p><strong>Issue:</strong> {job.issue}</p>
            <p><strong>Location:</strong> {job.address}</p>
            <p><strong>Time Slot:</strong> {job.timeSlot}</p>
          </div>

          {/* Rejection Reason Input */}
          {showReasonInput && (
            <div className="space-y-2">
              <label htmlFor="rejectionReason" className="text-sm font-medium">Please provide a reason for rejection</label>
              <input
                id="rejectionReason"
                type="text"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="e.g., Too far, incorrect appliance type"
                className="w-full p-2 border rounded-md bg-transparent dark:border-gray-600"
                autoFocus
              />
            </div>
          )}

          {/* Action Buttons: CHANGE HIGHLIGHT */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            {showReasonInput ? (
              // View after clicking "Reject"
              <>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setShowReasonInput(false)} // This is the new "go back" functionality
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back
                </Button>
                <Button
                  variant="destructive"
                  size="lg"
                  onClick={handleConfirmReject}
                  disabled={!rejectionReason.trim()}
                >
                  <X className="mr-2 h-5 w-5" />
                  Confirm Reject
                </Button>
              </>
            ) : (
              // Initial view
              <>
                <Button
                  variant="destructive"
                  size="lg"
                  onClick={() => setShowReasonInput(true)} // Shows the reason input and "Back" button
                >
                  <X className="mr-2 h-5 w-5" />
                  Reject
                </Button>
                <Button
                  variant="default"
                  size="lg"
                  onClick={onAccept}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Check className="mr-2 h-5 w-5" />
                  Accept
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}