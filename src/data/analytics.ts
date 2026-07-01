import type { CategorySlice, FunnelStage, TimeSeriesPoint } from "@/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export const clientAnalytics = {
  totalSpending: 248600,
  monthlySpending: 38200,
  avgContractValue: 8020,
  completionRate: 92,
  avgHiringTime: 4.2,
  activeContracts: 2,
  milestoneApprovalTime: 1.6,
  spendingTrend: MONTHS.map((label, i) => ({
    label,
    value: [28000, 31500, 36000, 29800, 42000, 38200][i],
  })) as TimeSeriesPoint[],
  spendingByCategory: [
    { label: "Engineering", value: 142000, color: "#4f46e5" },
    { label: "Design", value: 58000, color: "#0284c7" },
    { label: "Data", value: 28600, color: "#16a34a" },
    { label: "Content", value: 12000, color: "#d97706" },
    { label: "Other", value: 8000, color: "#94a3b8" },
  ] as CategorySlice[],
  contractStatus: [
    { label: "Active", value: 2, color: "#4f46e5" },
    { label: "Completed", value: 18, color: "#16a34a" },
    { label: "Disputed", value: 1, color: "#dc2626" },
    { label: "Cancelled", value: 2, color: "#94a3b8" },
  ] as CategorySlice[],
  talentCategories: [
    { label: "Engineering", value: 14, color: "#4f46e5" },
    { label: "Design", value: 9, color: "#0284c7" },
    { label: "Data Science", value: 5, color: "#16a34a" },
    { label: "Content", value: 3, color: "#d97706" },
  ] as CategorySlice[],
  insights: [
    "Your average hiring time dropped 1.1 days this quarter.",
    "Design contracts have your fastest milestone approval at 0.9 days.",
    "You spent 14% more on engineering vs. last quarter.",
  ],
};

export const talentAnalytics = {
  totalEarnings: 412000,
  monthlyEarnings: 14800,
  proposalSuccessRate: 38,
  profileViews: 1284,
  avgRating: 4.95,
  onTimeRate: 98,
  avgContractValue: 7920,
  clientReturnRate: 64,
  earningsTrend: MONTHS.map((label, i) => ({
    label,
    value: [9200, 11400, 13800, 10600, 16200, 14800][i],
  })) as TimeSeriesPoint[],
  earningsByCategory: [
    { label: "Product Design", value: 268000, color: "#db2777" },
    { label: "Design Systems", value: 92000, color: "#7c3aed" },
    { label: "UX Research", value: 32000, color: "#0284c7" },
    { label: "Consulting", value: 20000, color: "#16a34a" },
  ] as CategorySlice[],
  proposalFunnel: [
    { label: "Submitted", value: 132 },
    { label: "Viewed", value: 98 },
    { label: "Shortlisted", value: 61 },
    { label: "Interviewing", value: 34 },
    { label: "Hired", value: 50 },
  ] as FunnelStage[],
  proposalStatus: [
    { label: "Accepted", value: 50, color: "#16a34a" },
    { label: "Pending", value: 12, color: "#d97706" },
    { label: "Rejected", value: 46, color: "#dc2626" },
    { label: "Withdrawn", value: 24, color: "#94a3b8" },
  ] as CategorySlice[],
  insights: [
    "Your proposal success rate is 12 points above the platform average.",
    "Profile views rose 22% after you updated your portfolio.",
    "Clients who hire you return 64% of the time — top decile.",
  ],
};

export const adminAnalytics = {
  totalUsers: 18420,
  activeClients: 6240,
  activeTalent: 9870,
  activeProjects: 1342,
  activeContracts: 2108,
  grossVolume: 14200000,
  platformRevenue: 1280000,
  pendingWithdrawals: 42,
  openDisputes: 7,
  reportedContent: 14,
  monthlyActiveUsers: 11200,
  disputeRate: 1.8,
  userGrowth: MONTHS.map((label, i) => ({
    label,
    value: [12800, 13900, 15100, 16200, 17300, 18420][i],
    secondary: [8200, 8900, 9500, 10100, 10700, 11200][i],
  })) as TimeSeriesPoint[],
  revenueTrend: MONTHS.map((label, i) => ({
    label,
    value: [182000, 198000, 214000, 226000, 248000, 280000][i],
  })) as TimeSeriesPoint[],
  contractStatus: [
    { label: "Active", value: 2108, color: "#4f46e5" },
    { label: "Completed", value: 9840, color: "#16a34a" },
    { label: "Disputed", value: 38, color: "#dc2626" },
    { label: "Cancelled", value: 412, color: "#94a3b8" },
  ] as CategorySlice[],
  conversionFunnel: [
    { label: "Signups", value: 24000 },
    { label: "Verified", value: 18420 },
    { label: "Posted/Applied", value: 12200 },
    { label: "First contract", value: 6800 },
    { label: "Repeat", value: 4100 },
  ] as FunnelStage[],
  topCategories: [
    { label: "Engineering", value: 4200000, color: "#4f46e5" },
    { label: "Design", value: 3100000, color: "#0284c7" },
    { label: "Data Science", value: 2400000, color: "#16a34a" },
    { label: "Content", value: 1800000, color: "#d97706" },
    { label: "Marketing", value: 1500000, color: "#7c3aed" },
    { label: "Other", value: 1200000, color: "#94a3b8" },
  ] as CategorySlice[],
  geoDistribution: [
    { label: "North America", value: 38, color: "#4f46e5" },
    { label: "Europe", value: 31, color: "#0284c7" },
    { label: "Asia", value: 19, color: "#16a34a" },
    { label: "Latin America", value: 8, color: "#d97706" },
    { label: "Africa", value: 4, color: "#7c3aed" },
  ] as CategorySlice[],
  insights: [
    "Gross volume is up 13% month-over-month, led by engineering contracts.",
    "Dispute rate held steady at 1.8% — below the 2.5% target.",
    "42 withdrawals are pending review; 3 are flagged medium risk or higher.",
  ],
};
