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
  creditScore: number;
  annualSalary: number;
  age?: number;
}

export interface Transaction {
  id: string;
  date: string;
  title: string;
  category: string;
  type: 'Income' | 'Expense';
  amount: number;
  account: string;
  status: 'Completed' | 'Pending';
}

export type BankType = 'Public Sector' | 'Private Sector' | 'Small Finance Bank' | 'Rural Bank' | 'Cooperative Society';

export interface BankInfo {
  id: string;
  name: string;
  type: BankType;
  logo: string;
  minInterestRate: number; // % p.a.
  maxTenureYears: number;
  processingFee: string;
  minCreditScore: number;
  maxLtv: number; // Loan to Value %
  officialWebsite: string;
  loanDetailsUrl: string;
  customerCare: string;
  features: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  model?: 'grok-3' | 'llama-3.3';
  text: string;
  timestamp: string;
  imageGenPrompt?: string;
  comparisonChart?: {
    bankA: string;
    bankB: string;
    rateA: number;
    rateB: number;
    emiA: number;
    emiB: number;
    savings: number;
  };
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

