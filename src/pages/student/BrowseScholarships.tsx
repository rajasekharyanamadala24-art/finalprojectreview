import { useState } from "react";
import { scholarships, applications } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Search, DollarSign, Calendar, Building, GraduationCap } from "lucide-react";
import { toast } from "sonner";

const categories = ["All", "STEM", "Leadership", "Arts", "Diversity", "International"];

const BrowseScholarships = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = scholarships.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.provider.toLowerCase().includes(search.toLowerCase()) ||
      s.eligibility.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || s.category === category;
    return matchSearch && matchCategory;
  });

  const alreadyApplied = (schId: string) =>
    applications.some((a) => a.studentId === user?.id && a.scholarshipId === schId);

  const handleApply = () => {
    toast.success("Application submitted successfully!");
    setSelectedId(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Browse Scholarships</h1>
          <p className="text-muted-foreground text-sm">Find and apply for scholarships that match your profile</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, provider, or eligibility..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s) => (
            <Card key={s.id} className="shadow-card hover:shadow-card-hover transition-shadow duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base leading-tight">{s.title}</CardTitle>
                  <Badge variant="secondary" className="shrink-0 text-xs">{s.category}</Badge>
                </div>
                <CardDescription className="text-xs line-clamp-2">{s.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <DollarSign className="h-3.5 w-3.5" />
                    <span className="font-semibold text-foreground">${s.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{s.deadline}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground col-span-2">
                    <Building className="h-3.5 w-3.5" />
                    <span>{s.provider}</span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  <GraduationCap className="inline h-3.5 w-3.5 mr-1" />
                  {s.eligibility}
                </div>

                <Dialog open={selectedId === s.id} onOpenChange={(open) => setSelectedId(open ? s.id : null)}>
                  <DialogTrigger asChild>
                    <Button
                      className="w-full"
                      size="sm"
                      disabled={alreadyApplied(s.id)}
                      variant={alreadyApplied(s.id) ? "outline" : "default"}
                    >
                      {alreadyApplied(s.id) ? "Already Applied" : "Apply Now"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Apply: {s.title}</DialogTitle>
                      <DialogDescription>Complete the form below to submit your application</DialogDescription>
                    </DialogHeader>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleApply();
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label>Personal Statement</Label>
                        <Textarea placeholder="Tell us why you deserve this scholarship..." rows={4} required />
                      </div>
                      <div className="space-y-2">
                        <Label>Upload Documents</Label>
                        <Input type="file" multiple accept=".pdf,.doc,.docx" />
                        <p className="text-xs text-muted-foreground">PDF or Word documents only</p>
                      </div>
                      <Button type="submit" className="w-full">Submit Application</Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Search className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>No scholarships found matching your criteria.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BrowseScholarships;
