"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import StatCard from "@/components/stat-card";
import QuickActionCard from "@/components/quick-action-card";
import { useAuth } from "@/context/AuthContext";
import { getMyPolls, getRecentActivity, getStatistic } from "@/lib/polls";

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalPolls: 0,
    activePolls: 0,
    totalVotes: 0,
  });
  const [recentActivity, setRrecentActivity] = useState([]);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchStats();
    }
  }, [isAuthenticated]);
  useEffect(() => {}, []);

  const fetchStats = async () => {
    try {
      const response = await getStatistic();
      const responseRecentActivity = await getRecentActivity();
      setRrecentActivity(responseRecentActivity.data.polls);
      setStats({...response.data.statistics});
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  };

  if (loading || !isAuthenticated) {
    return (
      <div className="flex h-screen bg-background items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const statsData = [
    {
      title: "Total Polls Created",
      value: stats.totalPolls,
      icon: (
        <svg
          className="w-7 h-7 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      title: "Active Polls",
      value: stats.activePolls,
      icon: (
        <svg
          className="w-7 h-7 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      color: "accent",
    },
    {
      title: "Total Votes Received",
      value: stats.totalVotes,
      icon: (
        <svg
          className="w-7 h-7 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      color: "secondary",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.username || "User"}!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your polls
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-in">
        {statsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-accent/10 p-8 mb-8 animate-fade-in">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Create a new poll</h2>
            <p className="text-muted-foreground mb-4">
              Gather insights and engage your audience with interactive polls
            </p>
            <a
              href="/polls/create"
              className="inline-block px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Get Started
            </a>
          </div>
          <div className="hidden md:block text-5xl opacity-20">📊</div>
        </div>
      </div>
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
          <QuickActionCard
            title="Create Poll"
            description="Start a new poll and collect responses"
            icon="➕"
            href="/polls/create"
            variant="primary"
          />
          <QuickActionCard
            title="Browse Polls"
            description="Explore and vote on active polls"
            icon="🔍"
            href="/polls"
            variant="accent"
          />
          <QuickActionCard
            title="My Polls"
            description="View and manage your polls"
            icon="📈"
            href="/my-polls"
            variant="secondary"
          />
        </div>
      </div>
      <div className="animate-fade-in">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        {recentActivity.length === 0 ? (
          <div className="p-6 bg-card rounded-xl border border-border text-center text-muted-foreground">
            You have no recent activity yet.
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="divide-y divide-border">
              {recentActivity.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <p className="font-medium text-sm">{item.question}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.total_votes} votes
                    </p>
                  </div>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      item.status === "Active"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
