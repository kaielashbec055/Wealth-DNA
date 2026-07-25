export interface FinancialGoalNode {
  id: string;
  title: string;
  category: 'savings' | 'asset' | 'education' | 'lifestyle' | 'retirement' | 'protection' | 'business';
  targetAmount: number;
  currentAmount: number;
  iconName: string;
  color: string; // e.g. hex or tailwind color class
  priority: 'High' | 'Medium' | 'Low';
  estimatedCompletion: string;
  monthlyContribution: number;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
  suggestions: string[];
  status: 'Completed' | 'In Progress' | 'Upcoming';
  image: string;
  description: string;
}

export interface InvestmentAsset {
  id: string;
  name: string;
  category: 'Stocks' | 'Mutual Funds' | 'Gold' | 'Fixed Deposit' | 'Crypto' | 'Bonds';
  investedAmount: number;
  currentValue: number;
  returnsPercent: number;
  allocationPercent: number;
  riskScore: 'Low' | 'Moderate' | 'High';
  icon: string;
}

export interface LoanItem {
  id: string;
  name: string;
  type: 'Home Loan' | 'Car Loan' | 'Education Loan' | 'Personal Loan';
  totalLoanAmount: number;
  remainingBalance: number;
  emi: number;
  interestRate: number;
  tenureYears: number;
  startDate: string;
  lender: string;
}

export interface InsurancePolicy {
  id: string;
  policyName: string;
  type: 'Health Insurance' | 'Life Insurance' | 'Vehicle Insurance';
  provider: string;
  sumAssured: number;
  annualPremium: number;
  renewalDate: string;
  status: 'Active' | 'Renewal Due' | 'Expired';
  policyNumber: string;
}

export interface Milestone {
  id: string;
  title: string;
  targetYear: string;
  targetAmount: number;
  status: 'Completed' | 'Current' | 'Future';
  category: string;
  icon: string;
}

export interface MetricCardData {
  id: string;
  title: string;
  value: number;
  formattedValue: string;
  trend: number;
  trendText: string;
  isPositive: boolean;
  sparklineData: number[];
  category: 'overview' | 'income' | 'expense' | 'savings' | 'investments' | 'loans' | 'insurance' | 'emergency';
  accentColor: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  occupation: string;
  city: string;
  monthlyIncome: number;
  monthlyExpenses: number;
  netWorth: number;
  savingsRate: number;
  financialScore: number;
  investmentHealthScore: number;
  riskTolerance: 'Conservative' | 'Moderate' | 'Aggressive';
}

export interface FinancialReportSummary {
  financialScore: number;
  savingsScore: number;
  investmentHealth: number;
  riskAnalysis: string;
  monthlySummary: {
    income: number;
    expenses: number;
    surplus: number;
  };
  keyInsights: string[];
}
