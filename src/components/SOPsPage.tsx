import { useState } from "react";
import { FileText, CheckCircle, Download, ExternalLink, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface Document {
  id: string;
  title: string;
  type: "sop" | "legal" | "safety";
  description: string;
  isAcknowledged: boolean;
  lastUpdated: string;
  isRequired: boolean;
}

export function SOPsPage() {
  const { toast } = useToast();
  
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      title: "Standard Operating Procedures for Home Appliance Repair",
      type: "sop",
      description: "Complete guide for diagnosing and repairing washing machines, refrigerators, and other home appliances.",
      isAcknowledged: false,
      lastUpdated: "2024-01-15",
      isRequired: true
    },
    {
      id: "2", 
      title: "Safety Guidelines and Protocols",
      type: "safety",
      description: "Essential safety measures to follow while working with electrical appliances and in customer homes.",
      isAcknowledged: true,
      lastUpdated: "2024-01-10",
      isRequired: true
    },
    {
      id: "3",
      title: "Customer Service Standards",
      type: "sop", 
      description: "Professional conduct guidelines for interacting with customers and maintaining service quality.",
      isAcknowledged: false,
      lastUpdated: "2024-01-12",
      isRequired: true
    },
    {
      id: "4",
      title: "Legal Compliance and Documentation",
      type: "legal",
      description: "Legal requirements, warranty policies, and proper documentation procedures.",
      isAcknowledged: false,
      lastUpdated: "2024-01-08",
      isRequired: true
    },
    {
      id: "5",
      title: "Parts and Inventory Management",
      type: "sop",
      description: "Guidelines for managing spare parts, inventory tracking, and cost estimation.",
      isAcknowledged: true,
      lastUpdated: "2024-01-05",
      isRequired: false
    }
  ]);

  const typeColors = {
    sop: "pending",
    legal: "destructive", 
    safety: "warning"
  };

  const typeLabels = {
    sop: "SOP",
    legal: "Legal",
    safety: "Safety"
  };

  const handleAcknowledge = (documentId: string, isChecked: boolean) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === documentId 
          ? { ...doc, isAcknowledged: isChecked }
          : doc
      )
    );
    
    if (isChecked) {
      toast({
        title: "Document Acknowledged", 
        description: "Thank you for confirming that you have read and understood this document.",
      });
    }
  };

  const acknowledgedCount = documents.filter(doc => doc.isAcknowledged).length;
  const requiredCount = documents.filter(doc => doc.isRequired).length;
  const requiredAcknowledgedCount = documents.filter(doc => doc.isRequired && doc.isAcknowledged).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Standard Operating Procedures & Legal Documents</h1>
        <p className="text-muted-foreground">
          Read and acknowledge important documents for service quality and compliance
        </p>
      </div>

      {/* Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{acknowledgedCount}/{documents.length}</div>
              <div className="text-sm text-muted-foreground">Documents Acknowledged</div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-destructive">{requiredAcknowledgedCount}/{requiredCount}</div>
              <div className="text-sm text-muted-foreground">Required Documents</div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className={`text-2xl font-bold ${requiredAcknowledgedCount === requiredCount ? 'text-success' : 'text-warning'}`}>
                {requiredAcknowledgedCount === requiredCount ? "✅" : "⚠️"}
              </div>
              <div className="text-sm text-muted-foreground">Compliance Status</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Documents List */}
      <div className="space-y-4">
        {documents.map((document) => (
          <Card key={document.id} className={`${document.isRequired && !document.isAcknowledged ? 'border-warning' : ''}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">{document.title}</CardTitle>
                    <Badge variant={typeColors[document.type] as any} className="text-xs">
                      {typeLabels[document.type]}
                    </Badge>
                    {document.isRequired && (
                      <Badge variant="destructive" className="text-xs">
                        Required
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {document.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Last updated: {new Date(document.lastUpdated).toLocaleDateString()}
                  </p>
                </div>

                {document.isAcknowledged && (
                  <CheckCircle className="h-6 w-6 text-success flex-shrink-0" />
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  View Document
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open in New Tab
                </Button>
              </div>

              <div className="flex items-center space-x-2 p-4 bg-muted rounded-lg">
                <Checkbox
                  id={`acknowledge-${document.id}`}
                  checked={document.isAcknowledged}
                  onCheckedChange={(checked) => handleAcknowledge(document.id, checked as boolean)}
                />
                <label 
                  htmlFor={`acknowledge-${document.id}`}
                  className="text-sm font-medium cursor-pointer"
                >
                  I have read and understood this document
                </label>
              </div>

              {document.isRequired && !document.isAcknowledged && (
                <div className="flex items-center gap-2 text-warning text-sm">
                  <Shield className="h-4 w-4" />
                  <span>This document requires your acknowledgment for compliance</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Compliance Notice */}
      {requiredAcknowledgedCount < requiredCount && (
        <Card className="border-warning bg-warning/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-warning" />
              <div>
                <h4 className="font-semibold text-warning">Action Required</h4>
                <p className="text-sm text-muted-foreground">
                  You must acknowledge all required documents to maintain compliance and continue service assignments.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}