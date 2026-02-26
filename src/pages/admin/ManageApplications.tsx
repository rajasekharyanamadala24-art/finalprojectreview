import { useState } from "react";
import { applications as initialApps } from "@/data/mockData";
import { Application, ApplicationStatus } from "@/types";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const statuses: ApplicationStatus[] = ["submitted", "under_review", "approved", "rejected"];

const ManageApplications = () => {
  const [apps, setApps] = useState<Application[]>(initialApps);

  const updateStatus = (appId: string, status: ApplicationStatus) => {
    setApps((prev) => prev.map((a) => (a.id === appId ? { ...a, status } : a)));
    toast.success(`Status updated to ${status.replace("_", " ")}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Applications</h1>
          <p className="text-muted-foreground text-sm">Review and update student applications</p>
        </div>

        <Card className="shadow-card">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Scholarship</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Documents</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Update</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apps.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell>
                      <div className="font-medium">{app.studentName}</div>
                      <div className="text-xs text-muted-foreground">{app.studentEmail}</div>
                    </TableCell>
                    <TableCell className="font-medium">{app.scholarshipTitle}</TableCell>
                    <TableCell className="text-muted-foreground">{app.submittedAt}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{app.documents.join(", ")}</TableCell>
                    <TableCell><StatusBadge status={app.status} /></TableCell>
                    <TableCell>
                      <Select value={app.status} onValueChange={(val) => updateStatus(app.id, val as ApplicationStatus)}>
                        <SelectTrigger className="w-36">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {statuses.map((s) => (
                            <SelectItem key={s} value={s}>{s.replace("_", " ")}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ManageApplications;
