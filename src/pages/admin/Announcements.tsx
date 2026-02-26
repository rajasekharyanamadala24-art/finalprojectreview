import { useState } from "react";
import { financialAidInfos as initialInfos } from "@/data/mockData";
import { FinancialAidInfo } from "@/types";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { PlusCircle, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";

const Announcements = () => {
  const [items, setItems] = useState<FinancialAidInfo[]>(initialInfos);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const newItem: FinancialAidInfo = {
      id: `fai-${Date.now()}`,
      title: form.get("title") as string,
      description: form.get("description") as string,
      updatedAt: new Date().toISOString().split("T")[0],
    };
    setItems((prev) => [newItem, ...prev]);
    setDialogOpen(false);
    toast.success("Announcement published!");
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success("Announcement deleted.");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Financial Aid Announcements</h1>
            <p className="text-muted-foreground text-sm">Post updates and announcements for students</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><PlusCircle className="h-4 w-4 mr-2" /> New Announcement</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Announcement</DialogTitle>
                <DialogDescription>Create a new financial aid announcement</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="space-y-1">
                  <Label>Title</Label>
                  <Input name="title" required />
                </div>
                <div className="space-y-1">
                  <Label>Description</Label>
                  <Textarea name="description" rows={4} required />
                </div>
                <Button type="submit" className="w-full">Publish</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-4">
          {items.map((info) => (
            <Card key={info.id} className="shadow-card">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{info.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <Calendar className="h-3 w-3" /> {info.updatedAt}
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(info.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{info.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Announcements;
