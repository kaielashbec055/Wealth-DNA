import type {
  FinancialGoalNode,
  InvestmentAsset,
  LoanItem,
  InsurancePolicy,
  Milestone,
  MetricCardData,
  UserProfile,
  FinancialReportSummary,
  Transaction,
  BankInfo
} from '../types';

export const mockUserProfile: UserProfile = {
  name: "Aarav Sharma",
  email: "aarav.sharma@fintwin.io",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  occupation: "Senior Product Architect",
  city: "Bengaluru, India",
  monthlyIncome: 85000,
  monthlyExpenses: 42000,
  netWorth: 1840000,
  savingsRate: 50.5,
  financialScore: 84,
  investmentHealthScore: 78,
  riskTolerance: "Moderate",
  creditScore: 785,
  annualSalary: 1020000,
  age: 28
};

export const mockTransactions: Transaction[] = [
  {
    id: "tx_101",
    date: "2026-08-28",
    title: "Monthly Tech Salary",
    category: "Salary / Income",
    type: "Income",
    amount: 85000,
    account: "HDFC Salary Account",
    status: "Completed"
  },
  {
    id: "tx_102",
    date: "2026-08-27",
    title: "Parag Parikh Flexi Cap SIP",
    category: "Investments",
    type: "Expense",
    amount: 18000,
    account: "HDFC Primary Account",
    status: "Completed"
  },
  {
    id: "tx_103",
    date: "2026-08-25",
    title: "SBI Home Loan EMI",
    category: "Loans & EMI",
    type: "Expense",
    amount: 12500,
    account: "SBI Auto-Debit",
    status: "Completed"
  },
  {
    id: "tx_104",
    date: "2026-08-22",
    title: "HDFC Car Loan EMI",
    category: "Loans & EMI",
    type: "Expense",
    amount: 6000,
    account: "HDFC Savings Account",
    status: "Completed"
  },
  {
    id: "tx_105",
    date: "2026-08-20",
    title: "Freelance UI/UX Consulting",
    category: "Side Income",
    type: "Income",
    amount: 25000,
    account: "ICICI Business Account",
    status: "Completed"
  },
  {
    id: "tx_106",
    date: "2026-08-18",
    title: "House Rent & Maintenance",
    category: "Housing",
    type: "Expense",
    amount: 16000,
    account: "UPI Transfer",
    status: "Completed"
  },
  {
    id: "tx_107",
    date: "2026-08-15",
    title: "Groceries & Supermarket",
    category: "Food & Supplies",
    type: "Expense",
    amount: 4500,
    account: "Credit Card",
    status: "Completed"
  },
  {
    id: "tx_108",
    date: "2026-08-10",
    title: "Star Health Premium Renewal",
    category: "Insurance",
    type: "Expense",
    amount: 18200,
    account: "Net Banking",
    status: "Completed"
  }
];

export const mockBanksList: BankInfo[] = [
  // 1. Public Sector Banks
  {
    id: "sbi_bank",
    name: "State Bank of India (SBI)",
    type: "Public Sector",
    logo: "🏛️",
    minInterestRate: 8.40,
    maxTenureYears: 30,
    processingFee: "0.35% (Max ₹10,000 + GST)",
    minCreditScore: 720,
    maxLtv: 90,
    officialWebsite: "https://www.sbi.co.in/",
    loanDetailsUrl: "https://homeloans.sbi/products/sbi-home-loan",
    customerCare: "1800 1234 / 1800 2100",
    features: ["Zero hidden charges", "Lowest processing fees in India", "Interest calculated on daily reducing balance"]
  },
  {
    id: "bob_bank",
    name: "Bank of Baroda (BOB)",
    type: "Public Sector",
    logo: "🏦",
    minInterestRate: 8.45,
    maxTenureYears: 30,
    processingFee: "Zero processing fee under promotional schemes",
    minCreditScore: 700,
    maxLtv: 85,
    officialWebsite: "https://www.bankofbaroda.in/",
    loanDetailsUrl: "https://www.bankofbaroda.in/personal-banking/loans/home-loan",
    customerCare: "1800 5700",
    features: ["Special rate discount for Credit Score > 750", "Concession for women applicants"]
  },

  // 2. Private Sector Banks
  {
    id: "hdfc_bank",
    name: "HDFC Bank Ltd",
    type: "Private Sector",
    logo: "💳",
    minInterestRate: 8.50,
    maxTenureYears: 30,
    processingFee: "0.50% or ₹3,000 whichever is higher",
    minCreditScore: 750,
    maxLtv: 80,
    officialWebsite: "https://www.hdfcbank.com/",
    loanDetailsUrl: "https://www.hdfcbank.com/personal/borrow/popular-loans/home-loan",
    customerCare: "1800 202 6161",
    features: ["Instant digital sanction in 30 minutes", "Doorstep doorstep service", "Flexible EMI options"]
  },
  {
    id: "icici_bank",
    name: "ICICI Bank Ltd",
    type: "Private Sector",
    logo: "💎",
    minInterestRate: 8.60,
    maxTenureYears: 30,
    processingFee: "0.50% to 1% of loan amount",
    minCreditScore: 730,
    maxLtv: 85,
    officialWebsite: "https://www.icicibank.com/",
    loanDetailsUrl: "https://www.icicibank.com/personal-banking/loans/home-loan",
    customerCare: "1800 1080",
    features: ["Pre-approved loan offers for existing customers", "Express processing", "Competitive balance transfer rates"]
  },

  // 3. Small Finance Banks
  {
    id: "au_sfb",
    name: "AU Small Finance Bank",
    type: "Small Finance Bank",
    logo: "⚡",
    minInterestRate: 9.25,
    maxTenureYears: 25,
    processingFee: "1.00% + GST",
    minCreditScore: 680,
    maxLtv: 80,
    officialWebsite: "https://www.aubank.in/",
    loanDetailsUrl: "https://www.aubank.in/personal-banking/loans/home-loan",
    customerCare: "1800 1200 1200",
    features: ["Tailored for self-employed and informal income profiles", "Faster doorstep verification", "Minimal documentation"]
  },
  {
    id: "equitas_sfb",
    name: "Equitas Small Finance Bank",
    type: "Small Finance Bank",
    logo: "🌱",
    minInterestRate: 9.50,
    maxTenureYears: 20,
    processingFee: "1.25% + GST",
    minCreditScore: 650,
    maxLtv: 75,
    officialWebsite: "https://www.equitasbank.com/",
    loanDetailsUrl: "https://www.equitasbank.com/loans/home-loans",
    customerCare: "1800 103 1222",
    features: ["High focus on Tier 2 & Tier 3 cities", "Customized micro-property loans"]
  },

  // 4. Rural Banks (RRBs)
  {
    id: "karnataka_gramin",
    name: "Karnataka Gramin Bank (KGB)",
    type: "Rural Bank",
    logo: "🌾",
    minInterestRate: 8.85,
    maxTenureYears: 20,
    processingFee: "0.25% of loan amount",
    minCreditScore: 650,
    maxLtv: 80,
    officialWebsite: "https://karnatakagraminbank.com/",
    loanDetailsUrl: "https://karnatakagraminbank.com/home-loans.html",
    customerCare: "1800 425 1510",
    features: ["Specialized agricultural & rural housing schemes", "Government subsidy integration (PMAY)", "Low income requirement"]
  },
  {
    id: "prathama_up",
    name: "Prathama UP Gramin Bank",
    type: "Rural Bank",
    logo: "🚜",
    minInterestRate: 8.95,
    maxTenureYears: 20,
    processingFee: "0.30% of loan amount",
    minCreditScore: 640,
    maxLtv: 80,
    officialWebsite: "https://www.prathamaupbank.com/",
    loanDetailsUrl: "https://www.prathamaupbank.com/retail-loans",
    customerCare: "1800 180 7777",
    features: ["Deep rural penetration", "Easy guarantor acceptance"]
  },

  // 5. Cooperative Societies & Cooperative Banks
  {
    id: "saraswat_coop",
    name: "Saraswat Cooperative Bank",
    type: "Cooperative Society",
    logo: "🤝",
    minInterestRate: 8.75,
    maxTenureYears: 25,
    processingFee: "0.50% of loan amount",
    minCreditScore: 700,
    maxLtv: 85,
    officialWebsite: "https://www.saraswatbank.com/",
    loanDetailsUrl: "https://www.saraswatbank.com/content.aspx?id=Home-Loans",
    customerCare: "1800 22 9999",
    features: ["Community-oriented personalized banking", "Flexible repayment holidays", "Low pre-payment penalties"]
  },
  {
    id: "cosmos_coop",
    name: "Cosmos Cooperative Bank",
    type: "Cooperative Society",
    logo: "🏢",
    minInterestRate: 8.90,
    maxTenureYears: 20,
    processingFee: "0.50% of loan amount",
    minCreditScore: 680,
    maxLtv: 80,
    officialWebsite: "https://www.cosmosbank.com/",
    loanDetailsUrl: "https://www.cosmosbank.com/retail-loans/home-loan/",
    customerCare: "1800 233 0234",
    features: ["117 years of cooperative banking heritage", "Fast local committee approvals"]
  }
];

export const mockMetricCards: MetricCardData[] = [
  {
    id: "net_worth",
    title: "Net Worth",
    value: 1840000,
    formattedValue: "₹18,40,000",
    trend: +12.4,
    trendText: "+₹2,04,000 vs last year",
    isPositive: true,
    sparklineData: [1420000, 1500000, 1580000, 1650000, 1720000, 1790000, 1840000],
    category: "overview",
    accentColor: "#7C3AED" // Purple
  },
  {
    id: "monthly_income",
    title: "Monthly Income",
    value: 85000,
    formattedValue: "₹85,000",
    trend: +5.8,
    trendText: "Salary + Freelance",
    isPositive: true,
    sparklineData: [78000, 80000, 80000, 82000, 85000, 85000, 85000],
    category: "income",
    accentColor: "#10B981" // Green
  },
  {
    id: "monthly_expenses",
    title: "Monthly Expenses",
    value: 42000,
    formattedValue: "₹42,000",
    trend: -3.2,
    trendText: "₹3,000 saved this month",
    isPositive: true, // Lower expenses is positive
    sparklineData: [46000, 44000, 45000, 43000, 41000, 44000, 42000],
    category: "expense",
    accentColor: "#F59E0B" // Amber
  },
  {
    id: "monthly_savings",
    title: "Monthly Savings",
    value: 43000,
    formattedValue: "₹43,000",
    trend: +14.2,
    trendText: "50.5% Savings Rate",
    isPositive: true,
    sparklineData: [32000, 36000, 35000, 39000, 44000, 41000, 43000],
    category: "savings",
    accentColor: "#3B82F6" // Blue
  },
  {
    id: "total_investments",
    title: "Total Investments",
    value: 850000,
    formattedValue: "₹8,50,000",
    trend: +18.6,
    trendText: "CAGR 14.2% Portfolio",
    isPositive: true,
    sparklineData: [620000, 660000, 710000, 750000, 790000, 820000, 850000],
    category: "investments",
    accentColor: "#8B5CF6" // Violet
  },
  {
    id: "total_loans",
    title: "Active Loans",
    value: 710000,
    formattedValue: "₹7,10,000",
    trend: -8.4,
    trendText: "EMI: ₹18,500 / month",
    isPositive: true, // Declining loan balance is positive
    sparklineData: [850000, 830000, 810000, 780000, 750000, 730000, 710000],
    category: "loans",
    accentColor: "#EF4444" // Red
  },
  {
    id: "insurance_cover",
    title: "Insurance Cover",
    value: 12500000,
    formattedValue: "₹1.25 Crore",
    trend: 0,
    trendText: "Health + Term Covered",
    isPositive: true,
    sparklineData: [12500000, 12500000, 12500000, 12500000, 12500000, 12500000, 12500000],
    category: "insurance",
    accentColor: "#06B6D4" // Cyan
  },
  {
    id: "emergency_fund",
    title: "Emergency Fund",
    value: 300000,
    formattedValue: "₹3,00,000",
    trend: 100,
    trendText: "6 Months Buffer Ready",
    isPositive: true,
    sparklineData: [150000, 200000, 250000, 280000, 300000, 300000, 300000],
    category: "emergency",
    accentColor: "#EC4899" // Pink
  }
];

export const mockGoalNodes: FinancialGoalNode[] = [
  {
    id: "node_emergency",
    title: "Emergency Fund",
    category: "protection",
    targetAmount: 300000,
    currentAmount: 300000,
    iconName: "ShieldCheck",
    color: "#10B981", // Emerald
    priority: "High",
    estimatedCompletion: "Achieved",
    monthlyContribution: 0,
    riskLevel: "Low",
    suggestions: [
      "Keep this ₹3,00,000 in a high-yield liquid mutual fund or auto-sweep FD.",
      "Re-evaluate buffer size every 12 months based on inflation."
    ],
    status: "Completed",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=80",
    description: "Fully funded 6-month safety net covering essential living expenses and medical contingencies."
  },
  {
    id: "node_house",
    title: "Buy Dream House",
    category: "asset",
    targetAmount: 5000000,
    currentAmount: 750000,
    iconName: "Home",
    color: "#7C3AED", // Purple
    priority: "High",
    estimatedCompletion: "Nov 2030 (4.5 Years)",
    monthlyContribution: 25000,
    riskLevel: "Moderate",
    suggestions: [
      "Increase equity allocation by 5% to reach target 8 months earlier.",
      "Consider down payment buffer of 25% to minimize EMI burden."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    description: "Down payment savings for a 3BHK Apartment in East Bengaluru suburb."
  },
  {
    id: "node_car",
    title: "Buy EV SUV",
    category: "lifestyle",
    targetAmount: 1200000,
    currentAmount: 540000,
    iconName: "Car",
    color: "#3B82F6", // Blue
    priority: "Medium",
    estimatedCompletion: "Dec 2027 (1.5 Years)",
    monthlyContribution: 12000,
    riskLevel: "Moderate",
    suggestions: [
      "Current SIP on Flexi-Cap fund on track to hit 100% target by Q4 2027.",
      "Check EV state subsidy and zero-down payment bank loans before final purchase."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    description: "Electric vehicle upgrade to replace city hatchback for long family trips."
  },
  {
    id: "node_education",
    title: "Higher Studies / Masters",
    category: "education",
    targetAmount: 1500000,
    currentAmount: 900000,
    iconName: "GraduationCap",
    color: "#F59E0B", // Amber
    priority: "High",
    estimatedCompletion: "Aug 2027 (1 Year)",
    monthlyContribution: 15000,
    riskLevel: "Low",
    suggestions: [
      "Shift 30% of this fund to short-term Debt Funds to lock in capital safety.",
      "Explore employer tuition reimbursement program for up to ₹2,00,000 credit."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
    description: "Executive Management & AI specialization program fund."
  },
  {
    id: "node_retirement",
    title: "Retirement Corpus (FIRE)",
    category: "retirement",
    targetAmount: 20000000,
    currentAmount: 1600000,
    iconName: "Palmtree",
    color: "#EC4899", // Pink
    priority: "High",
    estimatedCompletion: "Year 2045 (19 Years)",
    monthlyContribution: 20000,
    riskLevel: "High",
    suggestions: [
      "Compounding phase: Maintain 75% Equity SIP (Index Funds + Aggressive Hybrid).",
      "Step up monthly contribution by 10% annually with salary appraisal."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    description: "Financial Independence, Retire Early (FIRE) nest egg generating ₹1.5L passive monthly inflation-adjusted income."
  },
  {
    id: "node_insurance",
    title: "Family Protection Cover",
    category: "protection",
    targetAmount: 12500000,
    currentAmount: 12500000,
    iconName: "ShieldAlert",
    color: "#06B6D4", // Cyan
    priority: "High",
    estimatedCompletion: "Achieved",
    monthlyContribution: 2500, // Monthly premium equivalent
    riskLevel: "Low",
    suggestions: [
      "Policy active: ₹1 Crore Term Cover + ₹25 Lakhs Super Top-Up Health.",
      "Ensure rider benefits cover Critical Illness and Permanent Disability."
    ],
    status: "Completed",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80",
    description: "Comprehensive risk protection covering family health and life uncertainties."
  },
  {
    id: "node_investments",
    title: "Wealth Creator Portfolio",
    category: "asset",
    targetAmount: 1500000,
    currentAmount: 850000,
    iconName: "TrendingUp",
    color: "#8B5CF6", // Violet
    priority: "High",
    estimatedCompletion: "Mar 2028 (2 Years)",
    monthlyContribution: 18000,
    riskLevel: "High",
    suggestions: [
      "Rebalance portfolio: Trim Small-cap by 5% and add Sovereign Gold Bonds.",
      "Set up automatic dividend reinvestment."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
    description: "Multi-asset growth engine compounding in Nifty 50, MidCap Funds, and Digital Gold."
  },
  {
    id: "node_loans",
    title: "Debt Freedom / Prepayment",
    category: "protection",
    targetAmount: 710000,
    currentAmount: 250000,
    iconName: "CreditCard",
    color: "#EF4444", // Red
    priority: "High",
    estimatedCompletion: "Oct 2027",
    monthlyContribution: 8000,
    riskLevel: "Low",
    suggestions: [
      "Pay 1 extra EMI per year on Home loan to reduce tenure by 42 months.",
      "Prioritize closing high-interest personal loan first."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80",
    description: "Accelerated loan amortization plan to become 100% debt free."
  },
  {
    id: "node_vacation",
    title: "Europe Tour 2027",
    category: "lifestyle",
    targetAmount: 250000,
    currentAmount: 200000,
    iconName: "Plane",
    color: "#14B8A6", // Teal
    priority: "Low",
    estimatedCompletion: "May 2027 (1 Year)",
    monthlyContribution: 5000,
    riskLevel: "Low",
    suggestions: [
      "Goal 80% achieved! Park funds in Arbitrage or Ultra Short Debt Fund.",
      "Lock in flight tickets 6 months in advance for 30% savings."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80",
    description: "14-day trip across Paris, Swiss Alps, and Rome."
  },
  {
    id: "node_business",
    title: "SaaS Micro-Venture Launch",
    category: "business",
    targetAmount: 2000000,
    currentAmount: 100000,
    iconName: "Rocket",
    color: "#F97316", // Orange
    priority: "Medium",
    estimatedCompletion: "Jan 2031 (5 Years)",
    monthlyContribution: 5000,
    riskLevel: "Very High",
    suggestions: [
      "Seed capital accumulation. Allocate surplus freelance income here.",
      "Test MVP product before committing full capital."
    ],
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
    description: "Initial bootstrap capital for building a B2B FinTech product."
  }
];

export const mockInvestmentAssets: InvestmentAsset[] = [
  {
    id: "inv_1",
    name: "Parag Parikh Flexi Cap Fund",
    category: "Mutual Funds",
    investedAmount: 280000,
    currentValue: 345000,
    returnsPercent: 23.2,
    allocationPercent: 40.5,
    riskScore: "Moderate",
    icon: "PieChart"
  },
  {
    id: "inv_2",
    name: "Nifty 50 Index ETF",
    category: "Stocks",
    investedAmount: 200000,
    currentValue: 238000,
    returnsPercent: 19.0,
    allocationPercent: 28.0,
    riskScore: "Moderate",
    icon: "TrendingUp"
  },
  {
    id: "inv_3",
    name: "Sovereign Gold Bond (SGB 2026)",
    category: "Gold",
    investedAmount: 100000,
    currentValue: 122000,
    returnsPercent: 22.0,
    allocationPercent: 14.3,
    riskScore: "Low",
    icon: "Coins"
  },
  {
    id: "inv_4",
    name: "HDFC Bank 1-Yr Fixed Deposit",
    category: "Fixed Deposit",
    investedAmount: 80000,
    currentValue: 85800,
    returnsPercent: 7.25,
    allocationPercent: 10.1,
    riskScore: "Low",
    icon: "Landmark"
  },
  {
    id: "inv_5",
    name: "Bitcoin & Ethereum Reserve",
    category: "Crypto",
    investedAmount: 40000,
    currentValue: 59200,
    returnsPercent: 48.0,
    allocationPercent: 7.1,
    riskScore: "High",
    icon: "Zap"
  }
];

export const mockLoans: LoanItem[] = [
  {
    id: "loan_1",
    name: "SBI Smart Home Loan",
    type: "Home Loan",
    totalLoanAmount: 850000,
    remainingBalance: 560000,
    emi: 12500,
    interestRate: 8.4,
    tenureYears: 15,
    startDate: "Jan 2022",
    lender: "State Bank of India"
  },
  {
    id: "loan_2",
    name: "HDFC Bank EV Car Loan",
    type: "Car Loan",
    totalLoanAmount: 250000,
    remainingBalance: 150000,
    emi: 6000,
    interestRate: 9.1,
    tenureYears: 4,
    startDate: "Jun 2023",
    lender: "HDFC Bank"
  }
];

export const mockInsurancePolicies: InsurancePolicy[] = [
  {
    id: "ins_1",
    policyName: "HDFC Life Click 2 Protect 3D",
    type: "Life Insurance",
    provider: "HDFC Life",
    sumAssured: 10000000,
    annualPremium: 14500,
    renewalDate: "15 Oct 2026",
    status: "Active",
    policyNumber: "POL-8849-2022"
  },
  {
    id: "ins_2",
    policyName: "Star Health Comprehensive Policy",
    type: "Health Insurance",
    provider: "Star Health",
    sumAssured: 2500000,
    annualPremium: 18200,
    renewalDate: "28 Aug 2026",
    status: "Renewal Due",
    policyNumber: "MED-3392-2023"
  },
  {
    id: "ins_3",
    policyName: "ICICI Lombard Zero Dep Car Cover",
    type: "Vehicle Insurance",
    provider: "ICICI Lombard",
    sumAssured: 650000,
    annualPremium: 9800,
    renewalDate: "12 Dec 2026",
    status: "Active",
    policyNumber: "CAR-9912-2024"
  }
];

export const mockMilestones: Milestone[] = [
  {
    id: "ms_1",
    title: "Emergency Buffer Locked",
    targetYear: "2024",
    targetAmount: 300000,
    status: "Completed",
    category: "Safety",
    icon: "ShieldCheck"
  },
  {
    id: "ms_2",
    title: "Buy EV Car",
    targetYear: "2026",
    targetAmount: 1200000,
    status: "Current",
    category: "Lifestyle",
    icon: "Car"
  },
  {
    id: "ms_3",
    title: "Higher Education Degree",
    targetYear: "2027",
    targetAmount: 1500000,
    status: "Future",
    category: "Education",
    icon: "GraduationCap"
  },
  {
    id: "ms_4",
    title: "Marriage & Celebration",
    targetYear: "2028",
    targetAmount: 2000000,
    status: "Future",
    category: "Life Event",
    icon: "Heart"
  },
  {
    id: "ms_5",
    title: "Buy Dream House",
    targetYear: "2030",
    targetAmount: 5000000,
    status: "Future",
    category: "Real Estate",
    icon: "Home"
  },
  {
    id: "ms_6",
    title: "Start SaaS Business",
    targetYear: "2031",
    targetAmount: 2000000,
    status: "Future",
    category: "Venture",
    icon: "Rocket"
  },
  {
    id: "ms_7",
    title: "FIRE Retirement (₹2 Cr)",
    targetYear: "2045",
    targetAmount: 20000000,
    status: "Future",
    category: "Retirement",
    icon: "Palmtree"
  }
];

export const mockNetWorthTrend = [
  { month: 'Jan', netWorth: 1520000, investments: 680000, debt: 820000 },
  { month: 'Feb', netWorth: 1560000, investments: 710000, debt: 800000 },
  { month: 'Mar', netWorth: 1610000, investments: 735000, debt: 780000 },
  { month: 'Apr', netWorth: 1650000, investments: 760000, debt: 760000 },
  { month: 'May', netWorth: 1710000, investments: 790000, debt: 740000 },
  { month: 'Jun', netWorth: 1780000, investments: 825000, debt: 720000 },
  { month: 'Jul', netWorth: 1840000, investments: 850000, debt: 710000 },
];

export const mockIncomeVsExpense = [
  { month: 'Feb', Income: 80000, Expense: 44000, Savings: 36000 },
  { month: 'Mar', Income: 80000, Expense: 45000, Savings: 35000 },
  { month: 'Apr', Income: 82000, Expense: 43000, Savings: 39000 },
  { month: 'May', Income: 85000, Expense: 41000, Savings: 44000 },
  { month: 'Jun', Income: 85000, Expense: 44000, Savings: 41000 },
  { month: 'Jul', Income: 85000, Expense: 42000, Savings: 43000 },
];

export const mockAssetDistribution = [
  { name: 'Mutual Funds', value: 345000, color: '#7C3AED' },
  { name: 'Direct Stocks', value: 238000, color: '#3B82F6' },
  { name: 'Gold (SGB)', value: 122000, color: '#F59E0B' },
  { name: 'Fixed Deposit', value: 85800, color: '#10B981' },
  { name: 'Crypto', value: 59200, color: '#EC4899' },
];

export const mockExpenseBreakdown = [
  { name: 'Housing & Utilities', amount: 16000, percentage: 38.1, color: '#8B5CF6' },
  { name: 'EMIs (Home + Car)', amount: 18500, percentage: 44.0, color: '#EF4444' },
  { name: 'Food & Dining', amount: 4500, percentage: 10.7, color: '#F59E0B' },
  { name: 'Entertainment & Shopping', amount: 3000, percentage: 7.1, color: '#06B6D4' },
];

export const mockFinancialReport: FinancialReportSummary = {
  financialScore: 84,
  savingsScore: 92,
  investmentHealth: 78,
  riskAnalysis: "Balanced growth with strong emergency protection cushion. Outstanding loan EMI accounts for 21.7% of gross income, well within safe 30% limits.",
  monthlySummary: {
    income: 85000,
    expenses: 42000,
    surplus: 43000
  },
  keyInsights: [
    "Your savings rate of 50.5% places you in the top 5% of disciplined investors in your income tier.",
    "Emergency fund of ₹3,00,000 fully cushions against 6 months of living expenses.",
    "Prepaying ₹5,000 extra per month on your Home loan will save ₹1,42,000 in interest payments.",
    "Increase retirement SIP step-up to 10% to achieve FIRE target 2.5 years ahead of schedule."
  ]
};

