import { scholarships, applications, notifications } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { GraduationCap, FileText, Clock, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const StudentDashboard = () => {
  const { user } = useAuth();
  const myApps = applications.filter((a) => a.studentId === user?.id);
  const approvedAmount = myApps
    .filter((a) => a.status === "approved")
    .reduce((sum, a) => {
      const sch = scholarships.find((s) => s.id === a.scholarshipId);
      return sum + (sch?.amount || 0);
    }, 0);

  const upcomingDeadlines = scholarships
    .filter((s) => new Date(s.deadline) > new Date())
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 3);

  const stats = [
    { label: "Applications", value: myApps.length, icon: FileText, color: "text-primary" },
    { label: "Approved", value: myApps.filter((a) => a.status === "approved").length, icon: GraduationCap, color: "text-success" },
    { label: "Funding Won", value: `$${approvedAmount.toLocaleString()}`, icon: DollarSign, color: "text-accent" },
    { label: "Available", value: scholarships.length, icon: Clock, color: "text-info" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Student Dashboard</h1>
          <p className="text-muted-foreground text-sm">Track your scholarships and applications</p>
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

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                Recent Applications
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/student/applications">View All</Link>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {myApps.length === 0 ? (
                <p className="text-sm text-muted-foreground">No applications yet.</p>
              ) : (
                myApps.map((app) => (
                  <div key={app.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div>
                      <div className="font-medium text-sm">{app.scholarshipTitle}</div>
                      <div className="text-xs text-muted-foreground">{app.submittedAt}</div>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                Upcoming Deadlines
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/student/scholarships">Browse All</Link>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingDeadlines.map((s) => (
                <div key={s.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <div className="font-medium text-sm">{s.title}</div>
                    <div className="text-xs text-muted-foreground">{s.provider}</div>
                  </div>
                  <div className="text-sm font-medium text-accent">{s.deadline}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
