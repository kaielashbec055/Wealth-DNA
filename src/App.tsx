import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { OverviewCards } from './components/OverviewCards';
import { FinancialNodeGraph } from './components/FinancialNodeGraph';
import { AnimatedSidePanel } from './components/AnimatedSidePanel';
import { MilestoneTimeline } from './components/MilestoneTimeline';
import { DependencyGraph } from './components/DependencyGraph';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { GoalsPage } from './pages/GoalsPage';
import { InvestmentsPage } from './pages/InvestmentsPage';
import { LoansPage } from './pages/LoansPage';
import { InsurancePage } from './pages/InsurancePage';
import { ReportsPage } from './pages/ReportsPage';
import { ProfilePage } from './pages/ProfilePage';
import { Footer } from './components/Footer';

import {
  mockMetricCards,
  mockGoalNodes,
  mockMilestones
} from './data/mockData';
import type { FinancialGoalNode } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  // State for Goal Nodes to allow interactive contribution simulation
  const [goalNodes, setGoalNodes] = useState<FinancialGoalNode[]>(mockGoalNodes);
  const [selectedNode, setSelectedNode] = useState<FinancialGoalNode | null>(null);

  // Contribution Simulator Handler
  const handleSimulateContribution = (nodeId: string, amount: number) => {
    setGoalNodes((prev) =>
      prev.map((node) => {
        if (node.id === nodeId) {
          const updatedCurrent = node.currentAmount + amount;
          const updatedNode = {
            ...node,
            currentAmount: updatedCurrent,
            status: updatedCurrent >= node.targetAmount ? ('Completed' as const) : node.status
          };
          if (selectedNode?.id === nodeId) {
            setSelectedNode(updatedNode);
          }
          return updatedNode;
        }
        return node;
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 selection:bg-purple-500 selection:text-white relative">
      
      {/* Sticky Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
      />

      {/* Main Content Viewport */}
      <main
        className={`transition-all duration-300 min-h-[calc(100vh-80px)] p-6 lg:p-8 ${
          isCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <AnimatePresence mode="wait">
          
          {/* Dashboard View (Default / Main Overview) */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {/* Landing Hero */}
              <LandingHero
                onExploreBlueprint={() => setActiveTab('blueprint')}
                onViewDashboard={() => {
                  const elem = document.getElementById('section-overview');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }}
              />

              {/* Section 1: Overview Cards */}
              <div id="section-overview">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white tracking-tight">Ecosystem Overview Metrics</h3>
                  <p className="text-xs text-zinc-400">High-level financial KPIs, income vs outlays, and asset growth</p>
                </div>
                <OverviewCards cards={mockMetricCards} onSelectCategory={(cat) => setActiveTab(cat)} />
              </div>

              {/* Section 2: Interactive Financial Node Graph */}
              <div>
                <FinancialNodeGraph
                  goalNodes={goalNodes}
                  onSelectNode={(node) => setSelectedNode(node)}
                />
              </div>

              {/* Section 4: Milestone Timeline */}
              <MilestoneTimeline milestones={mockMilestones} />

              {/* Section 5: Goal Dependency Graph */}
              <DependencyGraph />

              {/* Section 6: Premium Analytics */}
              <AnalyticsDashboard />
            </motion.div>
          )}

          {/* Blueprint Node Graph View */}
          {activeTab === 'blueprint' && (
            <motion.div
              key="blueprint"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-white">Financial Life Blueprint Canvas</h2>
                <p className="text-xs text-zinc-400">
                  Full-page interactive React Flow ecosystem connecting all life goals to center "YOU"
                </p>
              </div>

              <FinancialNodeGraph
                goalNodes={goalNodes}
                onSelectNode={(node) => setSelectedNode(node)}
              />

              <DependencyGraph />
            </motion.div>
          )}

          {/* Timeline View */}
          {activeTab === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <MilestoneTimeline milestones={mockMilestones} />
            </motion.div>
          )}

          {/* Goals Page */}
          {(activeTab === 'goals' || activeTab === 'emergency') && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <GoalsPage
                goals={goalNodes}
                onSelectGoal={(goal) => setSelectedNode(goal)}
              />
            </motion.div>
          )}

          {/* Investments Page */}
          {activeTab === 'investments' && (
            <motion.div
              key="investments"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <InvestmentsPage />
            </motion.div>
          )}

          {/* Loans Page */}
          {activeTab === 'loans' && (
            <motion.div
              key="loans"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <LoansPage />
            </motion.div>
          )}

          {/* Insurance Page */}
          {activeTab === 'insurance' && (
            <motion.div
              key="insurance"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <InsurancePage />
            </motion.div>
          )}

          {/* Analytics Page */}
          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AnalyticsDashboard />
            </motion.div>
          )}

          {/* Reports Page */}
          {activeTab === 'reports' && (
            <motion.div
              key="reports"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ReportsPage />
            </motion.div>
          )}

          {/* Profile & Settings Page */}
          {(activeTab === 'profile' || activeTab === 'settings') && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ProfilePage />
            </motion.div>
          )}

        </AnimatePresence>

        {/* Footer */}
        <Footer setActiveTab={setActiveTab} />
      </main>

      {/* Section 3: Animated Side Panel */}
      <AnimatedSidePanel
        selectedNode={selectedNode}
        onClose={() => setSelectedNode(null)}
        onSimulateContribution={handleSimulateContribution}
      />
    </div>
  );
}

export default App;
