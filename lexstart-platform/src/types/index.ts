export type UserRole = "student" | "firm" | "admin";

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  createdAt: Date;
}

export interface StudentProfile {
  id: string;
  userId: string;
  university: string;
  gpa: number;
  yearOfStudy: number;
  bio: string;
  skills: string[];
  isActive: boolean;
  profileVisibility: "public" | "verified_only" | "private";
  avatarUrl?: string;
}

export interface FirmProfile {
  id: string;
  userId: string;
  firmName: string;
  practiceAreas: string[];
  location: string;
  description: string;
  logoUrl?: string;
  isVerified: boolean;
  contactEmail: string;
  website?: string;
}

export interface Internship {
  id: string;
  firmId: string;
  firmName: string;
  firmLogo?: string;
  title: string;
  description: string;
  requirements: string[];
  practiceArea: string;
  location: string;
  modality: "presencial" | "remoto" | "mixto";
  duration: string;
  compensation?: string;
  startDate: Date;
  endDate?: Date;
  applicationDeadline: Date;
  status: "published" | "hidden" | "completed";
  minGPA?: number;
  minYearOfStudy?: number;
  createdAt: Date;
}

export interface Application {
  id: string;
  studentId: string;
  internshipId: string;
  status: "pending" | "reviewing" | "accepted" | "rejected";
  appliedAt: Date;
  updatedAt: Date;
  coverLetter?: string;
}

export interface Certification {
  id: string;
  studentId: string;
  internshipId: string;
  issuedAt: Date;
  validationCode: string;
  downloadUrl?: string;
}

export interface Reference {
  id: string;
  studentId: string;
  referrerName: string;
  referrerTitle: string;
  referrerAffiliation: string;
  referrerType: "professor" | "firm" | "other";
  relationshipPeriod: string;
  status: "pending" | "accepted" | "rejected";
  content?: string;
  isPublic: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  sentAt: Date;
  readAt?: Date;
}

export interface Document {
  id: string;
  userId: string;
  type: "cv" | "certificate" | "transcript" | "other";
  name: string;
  url: string;
  status: "pending" | "verified" | "rejected";
  uploadedAt: Date;
  verifiedBy?: string;
  verifiedAt?: Date;
}
