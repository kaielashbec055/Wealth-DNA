import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ProfileCreationPage } from './pages/ProfileCreationPage';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { AIAdvisorPage } from './pages/AIAdvisorPage';
import { ComparePage } from './pages/ComparePage';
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
import { SettingsPage } from './pages/SettingsPage';
import { Footer } from './components/Footer';

import {
  mockMetricCards,
  mockGoalNodes,
  mockMilestones,
  mockUserProfile
} from './data/mockData';
import type { FinancialGoalNode, UserProfile } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  React.useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>(mockUserProfile);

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

  const isAuthPage = activeTab === 'landing' || activeTab === 'login' || activeTab === 'signup' || activeTab === 'create_profile';

  return (
    <div className="min-h-screen bg-[#0d0f17] text-slate-100 selection:bg-indigo-500 selection:text-white relative">
      
      {/* Sticky Left Sidebar (hidden on public auth / landing views) */}
      {!isAuthPage && (
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
        />
      )}

      {/* Top Navbar */}
      {!isAuthPage && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isCollapsed={isCollapsed}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          userProfile={userProfile}
        />
      )}

      {/* Main Content Viewport */}
      <main
        className={`transition-all duration-300 min-h-[calc(100vh-80px)] p-6 lg:p-8 ${
          isAuthPage ? 'max-w-7xl mx-auto' : isCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <AnimatePresence mode="wait">
          
          {/* Landing Page */}
          {activeTab === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <LandingPage onNavigate={(tab) => setActiveTab(tab)} />
            </motion.div>
          )}

          {/* Login Page */}
          {activeTab === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <LoginPage
                onLoginSuccess={(creds) => {
                  if (creds?.email) {
                    setUserProfile((prev) => ({ ...prev, email: creds.email }));
                  }
                  setActiveTab('create_profile');
                }}
                onNavigateSignup={() => setActiveTab('signup')}
                onNavigateLanding={() => setActiveTab('landing')}
              />
            </motion.div>
          )}

          {/* Signup Page */}
          {activeTab === 'signup' && (
            <motion.div
              key="signup"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <SignupPage
                onSignupSuccess={(data) => {
                  if (data?.name) {
                    setUserProfile((prev) => ({
                      ...prev,
                      name: data.name,
                      email: data.email || prev.email
                    }));
                  }
                  setActiveTab('create_profile');
                }}
                onNavigateLogin={() => setActiveTab('login')}
                onNavigateLanding={() => setActiveTab('landing')}
              />
            </motion.div>
          )}

          {/* Profile Creation Page */}
          {activeTab === 'create_profile' && (
            <motion.div
              key="create_profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileCreationPage
                initialProfile={userProfile}
                onCompleteProfile={(updated) => {
                  setUserProfile(updated);
                  setActiveTab('home');
                }}
                onBack={() => setActiveTab('landing')}
              />
            </motion.div>
          )}

          {/* Home View */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <HomePage
                userProfile={userProfile}
                onNavigate={(tab) => setActiveTab(tab)}
              />
            </motion.div>
          )}

          {/* Dashboard View */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <DashboardPage />
            </motion.div>
          )}

          {/* AI Advisor Page */}
          {activeTab === 'ai_advisor' && (
            <motion.div
              key="ai_advisor"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AIAdvisorPage userProfile={userProfile} />
            </motion.div>
          )}

          {/* Compare Page (Loans & Investments 5 Sectors) */}
          {activeTab === 'compare' && (
            <motion.div
              key="compare"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ComparePage userProfile={userProfile} />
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
                <p className="text-xs text-slate-400">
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

          {/* Profile Page */}
          {activeTab === 'profile' && (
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

          {/* General Settings Page */}
          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <SettingsPage
                userProfile={userProfile}
                setUserProfile={setUserProfile}
                isDarkMode={isDarkMode}
                setIsDarkMode={setIsDarkMode}
              />
            </motion.div>
          )}

        </AnimatePresence>

        {/* Footer */}
        {!isAuthPage && <Footer setActiveTab={setActiveTab} />}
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