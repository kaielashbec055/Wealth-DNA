# Wealth DNA - Financial Life Blueprint 🧬💰

![Wealth DNA Banner](https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80)

**Wealth DNA** is a premium, modern, responsive Personal Finance SaaS frontend web application inspired by world-class fintech interfaces like Stripe, Linear, Ramp, CRED, and Notion AI.

It visualizes a user's complete financial ecosystem through interactive **React Flow** node graphs, milestone timelines, sequential goal dependency trees, real-time **Recharts** visual analytics, and an intelligent life blueprint engine.

---

## 🌟 Key Features & Highlights

### 1. 🌌 Interactive Financial Node Graph (Center "YOU")
- **Node Graph Engine**: Powered by **React Flow** with custom glassmorphic dark theme nodes.
- **Center Focus**: Features **YOU** at the center, radially connected with animated glowing edges to 10 financial milestone nodes:
  - 🏠 *Buy Dream House* (₹50,00,000)
  - 🚗 *Buy EV SUV* (₹12,00,000)
  - 🎓 *Higher Studies / Masters* (₹15,00,000)
  - 🌴 *FIRE Retirement Corpus* (₹2,00,00,000)
  - 🛡️ *Emergency Fund* (₹3,00,000)
  - 🏥 *Family Protection Cover* (₹1.25 Cr)
  - 📈 *Wealth Creator Portfolio* (₹8,50,000)
  - 💳 *Debt Freedom / Prepayment* (₹7,10,000)
  - ✈️ *Europe Tour 2027* (₹2,50,000)
  - 🚀 *SaaS Micro-Venture Launch* (₹20,00,000)

### 2. ⚡ Animated Slide-Over Side Panel
- Slide-in glassmorphic drawer powered by **Framer Motion** triggered when any node is clicked.
- Displays target vs saved progress, remaining balance, estimated completion date, monthly contribution, risk level, and AI recommendations.
- **Interactive Contribution Simulator**: Allows real-time simulated contributions directly updating progress metrics.

### 3. 🎯 Chronological Milestone Timeline
- Step-by-step horizontal timeline tracking milestones from Emergency Safety Buffers to FIRE Retirement.
- Status indicators: `Completed`, `Current Focus`, and `Future Horizon`.

### 4. 🔗 Goal Dependency Visualization
- Sequential prerequisite tree explaining the financial unlocking mechanism:
  $$\text{Emergency Fund} \longrightarrow \text{Investments} \longrightarrow \text{House} \longrightarrow \text{Business} \longrightarrow \text{Retirement}$$

### 5. 📊 Premium Recharts Analytics Dashboard
- High-fidelity visual charts with glassmorphic tooltips:
  - **Net Worth Trajectory** (Area chart with purple-to-indigo gradient)
  - **Monthly Cash Flow** (Income vs Expense grouped bar chart)
  - **Asset Allocation** (Multi-asset pie breakdown)
  - **Expense Categories** (Donut breakdown)
  - **Goal Target Comparisons** (Horizontal bar graph)

### 6. 📄 Printable Financial Audit Reports
- Executive dashboard with financial scores:
  - **Overall Score**: 84/100 (Grade A)
  - **Savings Efficiency**: 92/100 (Top 5% Discipline)
  - **Investment Health**: 78/100
- Includes print-ready layout (`window.print()`) and actionable recommendations.

### 7. 💼 Dedicated Financial Modules
- **Investments Tracker**: Mutual Funds, Stocks, Sovereign Gold Bonds, FDs, Crypto.
- **Loans & EMIs**: Home loan & car loan amortization trackers.
- **Insurance Shield**: Life, health, and vehicle policies with renewal alerts.
- **User Profile**: Income benchmarks, occupation, and risk tolerance controls.

---

## 🎨 Design System & Aesthetics

- **Dark Mode Theme**: Deep obsidian background (`#09090B`).
- **Color Palette**: Purple Accent (`#7C3AED`), Indigo Accent (`#4F46E5`), Blue Highlights (`#3B82F6`), Emerald (`#10B981`), Amber (`#F59E0B`).
- **Glassmorphism**: Translucent panels with subtle `backdrop-blur-md` and 1px border glows.
- **Typography**: Google Fonts Inter & Poppins.
- **Micro-Animations**: Framer Motion smooth 60fps transitions and hover scale feedback.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **React 19** | UI Framework |
| **Vite 8** | Lightning-fast Build Tool & HMR |
| **TypeScript** | Type-safe Codebase |
| **Tailwind CSS v4** | Modern Utility-First Styling |
| **Framer Motion** | Advanced UI Animations & Slide-overs |
| **React Flow** | Interactive Node Graph Engine |
| **Recharts** | Data Visualization & Analytics |
| **Lucide Icons** | Premium Vector Iconography |

---

## 🚀 Quick Start Guide

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your machine.

### Installation

1. **Clone the Repository**
```bash
git clone https://github.com/kaielashbec055/Wealth-DNA.git
cd Wealth-DNA
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

4. **Build for Production**
```bash
npm run build
```

---

## 📂 Project Structure

```
Wealth-DNA/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx             # Sticky navigation sidebar
│   │   ├── Navbar.tsx              # Top bar with net worth & search
│   │   ├── LandingHero.tsx         # Hero section
│   │   ├── OverviewCards.tsx       # KPI cards with SVG sparklines
│   │   ├── FinancialNodeGraph.tsx  # React Flow node canvas
│   │   ├── CustomNode.tsx          # Custom node component
│   │   ├── AnimatedSidePanel.tsx   # Slide-over detail panel
│   │   ├── MilestoneTimeline.tsx   # Horizontal timeline
│   │   ├── DependencyGraph.tsx     # Prerequisite chain
│   │   ├── AnalyticsDashboard.tsx  # Recharts visualizations
│   │   └── Footer.tsx              # Dark mode footer
│   ├── pages/
│   │   ├── GoalsPage.tsx           # Category-filtered goals
│   │   ├── InvestmentsPage.tsx     # Portfolio breakdown
│   │   ├── LoansPage.tsx           # Debt & EMI tracking
│   │   ├── InsurancePage.tsx       # Health & life coverages
│   │   ├── ReportsPage.tsx         # Printable audit report
│   │   └── ProfilePage.tsx         # User profile & settings
│   ├── data/
│   │   └── mockData.ts             # Realistic Indian financial dataset
│   ├── types/
│   │   └── index.ts                # TypeScript interface definitions
│   ├── utils/
│   │   └── formatters.ts           # INR currency formatters
│   ├── App.tsx                     # Main layout & router orchestration
│   ├── index.css                   # Glassmorphism & dark theme tokens
│   └── main.tsx                    # Application entry point
├── index.html                      # HTML root & SEO tags
├── package.json                    # Project dependencies
├── vite.config.ts                  # Vite configuration
└── README.md                       # Project documentation
```

---

## 📜 License & Originality

This project is custom-developed under the **MIT License**. All components, node graph mechanics, datasets, and design systems were created from scratch.
