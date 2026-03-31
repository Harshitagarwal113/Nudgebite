"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Flame } from "lucide-react";
import Dashboard from "@/components/Dashboard";
import ContextWizard from "@/components/ContextWizard";
import NudgeInterface from "@/components/NudgeInterface";
import SuccessScreen from "@/components/SuccessScreen";

type ViewState = "dashboard" | "wizard" | "nudge" | "success";

export default function Home() {
  const [view, setView] = useState<ViewState>("dashboard");

  const [userState, setUserState] = useState({
    name: "Harshit",
    habitScore: 90,
    currentStreak: 3,
    history: [] as any[],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [nudgeData, setNudgeData] = useState<{
    riskLevel: string;
    riskMessage: string;
    recommendations: any[];
  }>({ riskLevel: "", riskMessage: "", recommendations: [] });

  const handlePredict = async (context: any) => {
    setIsLoading(true);
    setView("nudge");
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(context),
      });
      const data = await res.json();
      setNudgeData(data);
    } catch {
      setNudgeData({
        riskLevel: "high",
        riskMessage: "Could not reach AI Coach. Showing backup suggestions.",
        recommendations: [],
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDecision = async (food: any) => {
    try {
      const res = await fetch("/api/decision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodId: food.id, healthScore: food.healthScore }),
      });
      const data = await res.json();
      if (data.success) {
        setUserState(data.user);
        setView("success");
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 md:p-8">
      {/* Phone frame container */}
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          height: 'min(840px, 92vh)',
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '28px',
          boxShadow: '0 8px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.04)',
          display: 'flex',
          flexDirection: 'column' as const,
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <header
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}
        >
          <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>
            <span style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Nudge</span>
            <span style={{ color: '#f0f0f5' }}>Bite</span>
          </h1>

          {view === "dashboard" && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '6px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: 700,
              background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)', color: '#f59e0b',
            }}>
              <Flame size={13} /> {userState.currentStreak} Day Streak
            </div>
          )}
        </header>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          <AnimatePresence mode="wait">
            {view === "dashboard" && (
              <Dashboard key="dash" user={userState} onHungry={() => setView("wizard")} />
            )}
            {view === "wizard" && (
              <ContextWizard key="wizard" onBack={() => setView("dashboard")} onSubmit={handlePredict} />
            )}
            {view === "nudge" && (
              <NudgeInterface key="nudge" isLoading={isLoading} nudgeData={nudgeData} onDecision={handleDecision} onBack={() => setView("wizard")} />
            )}
            {view === "success" && (
              <SuccessScreen key="success" user={userState} onDashboard={() => setView("dashboard")} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
