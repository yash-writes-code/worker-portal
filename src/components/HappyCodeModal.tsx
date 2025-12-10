import { useState } from "react";
import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface HappyCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string;
  customerName: string;
  onSuccess: (jobId: string) => void;
}

export function HappyCodeModal({ 
  isOpen, 
  onClose, 
  jobId, 
  customerName, 
  onSuccess 
}: HappyCodeModalProps) {
  const [happyCode, setHappyCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Mock happy code for demo - in real app, this would be validated against backend
  const validHappyCode = "HAPPY123";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!happyCode.trim()) {
      toast({
        title: "Error",
        description: "Please enter the Happy Code",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (happyCode.toUpperCase() === validHappyCode) {
        toast({
          title: "Job Completed Successfully!",
          description: `Job for ${customerName} has been marked as completed.`,
        });
        onSuccess(jobId);
        setHappyCode("");
        onClose();
      } else {
        toast({
          title: "Invalid Happy Code",
          description: "Please check the code provided by the customer and try again.",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleClose = () => {
    setHappyCode("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-success" />
            Complete Job
          </DialogTitle>
          <DialogDescription>
            Please enter the Happy Code provided by <strong>{customerName}</strong> to complete this job.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="happyCode">Happy Code</Label>
            <Input
              id="happyCode"
              placeholder="Enter Happy Code (e.g., HAPPY123)"
              value={happyCode}
              onChange={(e) => setHappyCode(e.target.value)}
              className="uppercase"
              autoComplete="off"
            />
            <p className="text-xs text-muted-foreground">
              The customer should provide you with this code after service completion.
            </p>
          </div>

          <DialogFooter className="flex gap-2">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading}
              className="min-w-24"
            >
              {isLoading ? "Validating..." : "Complete Job"}
            </Button>
          </DialogFooter>
        </form>

        {/* <div className="mt-4 p-3 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Demo Note:</strong> Use "HAPPY123" as the Happy Code for testing.
          </p>
        </div> */}
      </DialogContent>
    </Dialog>
  );
}