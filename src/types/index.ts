// ============================================================================
// ContractFlow — domain types
// ============================================================================

export type Role = "client" | "talent" | "admin";

export type UserStatus =
  | "active"
  | "pending"
  | "suspended"
  | "restricted"
  | "deactivated";

export type VerificationStatus = "verified" | "unverified" | "pending";

export type Availability = "available" | "open" | "unavailable";

export type ExperienceLevel = "entry" | "intermediate" | "expert";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  title?: string;
  avatarColor: string;
  avatarUrl?: string;
  status: UserStatus;
  verification: VerificationStatus;
  location: string;
  timezone: string;
  joinedAt: string;
  lastActiveAt: string;
  online?: boolean;
  rating?: number;
  reviewCount?: number;
  // talent-specific
  hourlyRate?: number;
  availability?: Availability;
  skills?: string[];
  bio?: string;
  experienceLevel?: ExperienceLevel;
  completedContracts?: number;
  successRate?: number;
  languages?: { name: string; level: string }[];
  portfolio?: PortfolioItem[];
  employment?: EmploymentItem[];
  education?: EducationItem[];
  certifications?: Certification[];
  totalEarned?: number;
  // client-specific
  company?: string;
  companySize?: string;
  industry?: string;
  totalSpent?: number;
  hireCount?: number;
  paymentVerified?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
}

export interface EmploymentItem {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string | null;
  summary: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  start: string;
  end: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: number;
}

export interface Review {
  id: string;
  contractId: string;
  authorId: string;
  targetId: string;
  rating: number;
  public: string;
  private?: string;
  tags: string[];
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Projects & proposals
// ---------------------------------------------------------------------------

export type ProjectStatus =
  | "draft"
  | "open"
  | "in_review"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "archived";

export type ProjectType = "fixed" | "hourly";
export type ProjectVisibility = "public" | "invite_only";

export interface ScreeningQuestion {
  id: string;
  question: string;
}

export interface Project {
  id: string;
  clientId: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  experienceLevel: ExperienceLevel;
  type: ProjectType;
  budgetMin: number;
  budgetMax: number;
  duration: string;
  deadline: string;
  visibility: ProjectVisibility;
  status: ProjectStatus;
  screeningQuestions: ScreeningQuestion[];
  attachments: Attachment[];
  proposalCount: number;
  invitedTalentIds: string[];
  views: number;
  createdAt: string;
  updatedAt: string;
}

export type ProposalStatus =
  | "draft"
  | "submitted"
  | "viewed"
  | "shortlisted"
  | "interviewing"
  | "accepted"
  | "rejected"
  | "withdrawn";

export interface ProposalMilestone {
  title: string;
  amount: number;
  duration: string;
}

export interface Proposal {
  id: string;
  projectId: string;
  talentId: string;
  clientId: string;
  coverLetter: string;
  amount: number;
  estimatedDelivery: string;
  milestones: ProposalMilestone[];
  answers: { questionId: string; answer: string }[];
  attachments: Attachment[];
  status: ProposalStatus;
  skillMatch: number;
  shortlisted: boolean;
  clientNote?: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Contracts & milestones
// ---------------------------------------------------------------------------

export type ContractStatus =
  | "draft"
  | "awaiting_acceptance"
  | "awaiting_funding"
  | "active"
  | "paused"
  | "completed"
  | "cancelled"
  | "disputed";

export type MilestoneStatus =
  | "draft"
  | "awaiting_funding"
  | "funded"
  | "in_progress"
  | "submitted"
  | "revision_requested"
  | "approved"
  | "released"
  | "refunded";

export interface Milestone {
  id: string;
  contractId: string;
  title: string;
  description: string;
  amount: number;
  dueDate: string;
  status: MilestoneStatus;
  revisionCount: number;
  attachments: Attachment[];
  submissionNote?: string;
  submittedAt?: string;
  activity: ActivityEntry[];
}

export interface Contract {
  id: string;
  title: string;
  clientId: string;
  talentId: string;
  projectId: string;
  status: ContractStatus;
  type: ProjectType;
  totalAmount: number;
  platformFeePct: number;
  scope: string;
  deliverables: string[];
  revisionPolicy: string;
  cancellationPolicy: string;
  terms: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  milestones: Milestone[];
  attachments: Attachment[];
  activity: ActivityEntry[];
}

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: "image" | "pdf" | "doc" | "zip" | "figma" | "other";
  uploadedAt: string;
}

export interface ActivityEntry {
  id: string;
  actorId: string;
  action: string;
  detail?: string;
  timestamp: string;
  type?: "milestone" | "payment" | "message" | "system" | "dispute";
}

// ---------------------------------------------------------------------------
// Messaging
// ---------------------------------------------------------------------------

export interface MessageAttachment {
  name: string;
  size: string;
  type: Attachment["type"];
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt: string;
  read: boolean;
  attachments?: MessageAttachment[];
  contractRef?: string;
  milestoneRef?: string;
  replyToId?: string;
  pinned?: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  contractId?: string;
  projectId?: string;
  subject: string;
  lastMessageAt: string;
  unread: number;
  messages: Message[];
}

// ---------------------------------------------------------------------------
// Wallet & payments
// ---------------------------------------------------------------------------

export type TransactionType =
  | "deposit"
  | "escrow_funding"
  | "milestone_release"
  | "refund"
  | "platform_fee"
  | "withdrawal"
  | "adjustment";

export type TransactionStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed"
  | "refunded"
  | "cancelled";

export interface Transaction {
  id: string;
  reference: string;
  userId: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  fee: number;
  net: number;
  currency: string;
  contractId?: string;
  milestoneId?: string;
  method?: string;
  description: string;
  createdAt: string;
  timeline: { label: string; timestamp: string; done: boolean }[];
}

export type PaymentMethodType = "card" | "bank" | "mobile";

export interface PaymentMethod {
  id: string;
  type: PaymentMethodType;
  label: string;
  detail: string;
  brand?: string;
  last4: string;
  expiry?: string;
  isDefault: boolean;
  verified: boolean;
}

export type WithdrawalStatus =
  | "pending"
  | "under_review"
  | "approved"
  | "processing"
  | "completed"
  | "rejected"
  | "cancelled";

export interface Withdrawal {
  id: string;
  reference: string;
  userId: string;
  amount: number;
  fee: number;
  net: number;
  methodId: string;
  methodLabel: string;
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt?: string;
  note?: string;
  riskScore: "low" | "medium" | "high";
}

// ---------------------------------------------------------------------------
// Disputes
// ---------------------------------------------------------------------------

export type DisputeStatus =
  | "open"
  | "evidence_requested"
  | "under_review"
  | "resolution_proposed"
  | "resolved"
  | "closed";

export type DisputePriority = "low" | "medium" | "high" | "urgent";

export interface DisputeEvidence {
  id: string;
  submittedBy: string;
  description: string;
  attachments: Attachment[];
  createdAt: string;
}

export interface Dispute {
  id: string;
  reference: string;
  contractId: string;
  milestoneId?: string;
  raisedBy: string;
  clientId: string;
  talentId: string;
  reason: string;
  description: string;
  requestedResolution: string;
  amount: number;
  status: DisputeStatus;
  priority: DisputePriority;
  assignedAdminId?: string;
  evidence: DisputeEvidence[];
  timeline: ActivityEntry[];
  proposedResolution?: string;
  finalResolution?: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

export type NotificationType =
  | "proposal"
  | "contract"
  | "milestone"
  | "payment"
  | "message"
  | "dispute"
  | "withdrawal"
  | "system"
  | "review";

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  href?: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Analytics
// ---------------------------------------------------------------------------

export interface TimeSeriesPoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface CategorySlice {
  label: string;
  value: number;
  color: string;
}

export interface FunnelStage {
  label: string;
  value: number;
}

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------

export type ReportStatus = "new" | "reviewing" | "actioned" | "dismissed";

export interface Report {
  id: string;
  type: "user" | "project" | "message";
  targetId: string;
  targetLabel: string;
  category: string;
  reason: string;
  reportedBy: string;
  priority: DisputePriority;
  status: ReportStatus;
  createdAt: string;
}

export interface AdminNote {
  id: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface AuditEntry {
  id: string;
  actorId: string;
  action: string;
  target: string;
  timestamp: string;
}
