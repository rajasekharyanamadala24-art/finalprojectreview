import { scholarships, applications } from "@/data/mockData";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Users, DollarSign, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";

const AdminDashboard = () => {
  const totalFunding = scholarships.reduce((s, sch) => s + sch.amount, 0);
  const stats = [
    { label: "Scholarships", value: scholarships.length, icon: GraduationCap, color: "text-primary" },
    { label: "Applications", value: applications.length, icon: FileText, color: "text-info" },
    { label: "Total Funding", value: `$${totalFunding.toLocaleString()}`, icon: DollarSign, color: "text-success" },
    { label: "Students", value: 2, icon: Users, color: "text-accent" },
  ];

  const recentApps = [...applications].sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">Manage scholarships, applications, and financial aid</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="shadow-card">
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-muted ${s.color}`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Recent Applications</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/applications">View All</Link>
              </Button>
            </div>
            <div className="space-y-3">
              {recentApps.map((app) => (
                <div key={app.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <div className="font-medium text-sm">{app.studentName}</div>
                    <div className="text-xs text-muted-foreground">{app.scholarshipTitle}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{app.submittedAt}</span>
                    <StatusBadge status={app.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
