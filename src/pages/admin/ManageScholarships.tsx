import { useState } from "react";
import { scholarships as initialScholarships } from "@/data/mockData";
import { Scholarship } from "@/types";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

const ManageScholarships = () => {
  const [items, setItems] = useState<Scholarship[]>(initialScholarships);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Scholarship | null>(null);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data: Scholarship = {
      id: editing?.id || `sch-${Date.now()}`,
      title: form.get("title") as string,
      description: form.get("description") as string,
      eligibility: form.get("eligibility") as string,
      amount: Number(form.get("amount")),
      deadline: form.get("deadline") as string,
      provider: form.get("provider") as string,
      category: form.get("category") as string,
      createdAt: editing?.createdAt || new Date().toISOString().split("T")[0],
    };
    if (editing) {
      setItems((prev) => prev.map((i) => (i.id === editing.id ? data : i)));
      toast.success("Scholarship updated!");
    } else {
      setItems((prev) => [...prev, data]);
      toast.success("Scholarship created!");
    }
    setDialogOpen(false);
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success("Scholarship deleted.");
  };

  const openEdit = (s: Scholarship) => {
    setEditing(s);
    setDialogOpen(true);
  };

  const openNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Manage Scholarships</h1>
            <p className="text-muted-foreground text-sm">Create, edit, and manage scholarship listings</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) setEditing(null); }}>
            <DialogTrigger asChild>
              <Button onClick={openNew}>
                <PlusCircle className="h-4 w-4 mr-2" /> Add Scholarship
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Scholarship" : "New Scholarship"}</DialogTitle>
                <DialogDescription>Fill in the details below</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSave} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Title</Label>
                    <Input name="title" defaultValue={editing?.title} required />
                  </div>
                  <div className="space-y-1">
                    <Label>Provider</Label>
                    <Input name="provider" defaultValue={editing?.provider} required />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label>Description</Label>
                  <Textarea name="description" defaultValue={editing?.description} rows={3} required />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <Label>Amount ($)</Label>
                    <Input name="amount" type="number" defaultValue={editing?.amount} required />
                  </div>
                  <div className="space-y-1">
                    <Label>Deadline</Label>
                    <Input name="deadline" type="date" defaultValue={editing?.deadline} required />
                  </div>
                  <div className="space-y-1">
                    <Label>Category</Label>
                    <Input name="category" defaultValue={editing?.category} required />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label>Eligibility</Label>
                  <Input name="eligibility" defaultValue={editing?.eligibility} required />
                </div>
                <Button type="submit" className="w-full">{editing ? "Update" : "Create"} Scholarship</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="shadow-card">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.title}</TableCell>
                    <TableCell className="text-muted-foreground">{s.provider}</TableCell>
                    <TableCell>${s.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-muted-foreground">{s.deadline}</TableCell>
                    <TableCell>{s.category}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(s)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(s.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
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

export default ManageScholarships;
