import { ApplicationStatus } from "@/types";
import { Badge } from "@/components/ui/badge";

const statusConfig: Record<ApplicationStatus, { label: string; className: string }> = {
  submitted: { label: "Submitted", className: "bg-info/15 text-info border-info/30" },
  under_review: { label: "Under Review", className: "bg-warning/15 text-warning border-warning/30" },
  approved: { label: "Approved", className: "bg-success/15 text-success border-success/30" },
  rejected: { label: "Rejected", className: "bg-destructive/15 text-destructive border-destructive/30" },
};

export const StatusBadge = ({ status }: { status: ApplicationStatus }) => {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
};
