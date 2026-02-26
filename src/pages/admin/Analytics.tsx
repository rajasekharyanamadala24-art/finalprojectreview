import { scholarships, applications } from "@/data/mockData";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["hsl(220, 65%, 22%)", "hsl(160, 50%, 40%)", "hsl(42, 90%, 55%)", "hsl(200, 80%, 50%)", "hsl(0, 72%, 51%)"];

const Analytics = () => {
  // Applications by status
  const statusData = [
    { name: "Submitted", value: applications.filter((a) => a.status === "submitted").length },
    { name: "Under Review", value: applications.filter((a) => a.status === "under_review").length },
    { name: "Approved", value: applications.filter((a) => a.status === "approved").length },
    { name: "Rejected", value: applications.filter((a) => a.status === "rejected").length },
  ];

  // Scholarships by category
  const categoryMap: Record<string, number> = {};
  scholarships.forEach((s) => {
    categoryMap[s.category] = (categoryMap[s.category] || 0) + 1;
  });
  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

  // Funding by provider
  const providerMap: Record<string, number> = {};
  scholarships.forEach((s) => {
    providerMap[s.provider] = (providerMap[s.provider] || 0) + s.amount;
  });
  const fundingData = Object.entries(providerMap).map(([name, amount]) => ({ name: name.split(" ").slice(0, 2).join(" "), amount }));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground text-sm">Overview of scholarship and application metrics</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Applications by Status</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label>
                    {statusData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Scholarships by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label>
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-card md:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Funding by Provider</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={fundingData}>
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
                  <Bar dataKey="amount" fill="hsl(220, 65%, 22%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
