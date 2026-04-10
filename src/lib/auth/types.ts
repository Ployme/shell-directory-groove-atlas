export type StaffRole = "curator" | "editor";

export interface StaffSession {
  userId: string;
  email: string;
  name: string;
  role: StaffRole;
  signedInAt: string;
}
