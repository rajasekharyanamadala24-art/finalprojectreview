export type UserRole = "admin" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export type ApplicationStatus = "submitted" | "under_review" | "approved" | "rejected";

export interface Scholarship {
  id: string;
  title: string;
  description: string;
  eligibility: string;
  amount: number;
  deadline: string;
  provider: string;
  category: string;
  createdAt: string;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  scholarshipId: string;
  scholarshipTitle: string;
  status: ApplicationStatus;
  submittedAt: string;
  documents: string[];
  essay?: string;
}

export interface FinancialAidInfo {
  id: string;
  title: string;
  description: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: "deadline" | "status_change" | "announcement";
}
