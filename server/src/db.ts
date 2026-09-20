import fs from 'fs';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'wealth_dna_db.json');

interface LocalDB {
  users: any[];
  banks: any[];
  transactions: any[];
}

const initialData: LocalDB = {
  users: [
    {
      id: 'usr_1',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@wealthdna.io',
      password: 'password123',
      occupation: 'Senior Product Architect',
      city: 'Bengaluru, India',
      monthlyIncome: 85000,
      monthlyExpenses: 42000,
      netWorth: 1840000,
      savingsRate: 50.5,
      creditScore: 785,
      riskTolerance: 'Moderate'
    }
  ],
  banks: [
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
      id: "hdfc_bank",
      name: "HDFC Bank Ltd",
      type: "Private Sector",
      logo: "💳",
      minInterestRate: 8.50,
      maxTenureYears: 30,
      processingFee: "0.50% or ₹3,000",
      minCreditScore: 750,
      maxLtv: 80,
      officialWebsite: "https://www.hdfcbank.com/",
      loanDetailsUrl: "https://www.hdfcbank.com/personal/borrow/popular-loans/home-loan",
      customerCare: "1800 202 6161",
      features: ["Instant digital sanction", "Doorstep service", "Flexible EMI options"]
    },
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
      features: ["Self-employed friendly", "Faster doorstep verification", "Minimal documentation"]
    },
    {
      id: "karnataka_gramin",
      name: "Karnataka Gramin Bank (KGB)",
      type: "Rural Bank",
      logo: "🌾",
      minInterestRate: 8.85,
      maxTenureYears: 20,
      processingFee: "0.25%",
      minCreditScore: 650,
      maxLtv: 80,
      officialWebsite: "https://karnatakagraminbank.com/",
      loanDetailsUrl: "https://karnatakagraminbank.com/home-loans.html",
      customerCare: "1800 425 1510",
      features: ["Agricultural & rural housing schemes", "PMAY subsidy integration"]
    },
    {
      id: "saraswat_coop",
      name: "Saraswat Cooperative Bank",
      type: "Cooperative Society",
      logo: "🤝",
      minInterestRate: 8.75,
      maxTenureYears: 25,
      processingFee: "0.50%",
      minCreditScore: 700,
      maxLtv: 85,
      officialWebsite: "https://www.saraswatbank.com/",
      loanDetailsUrl: "https://www.saraswatbank.com/content.aspx?id=Home-Loans",
      customerCare: "1800 22 9999",
      features: ["Community-oriented banking", "Flexible repayment terms"]
    }
  ],
  transactions: []
};

if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
}

export function readDB(): LocalDB {
  const data = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(data);
}

export function writeDB(data: LocalDB) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}
