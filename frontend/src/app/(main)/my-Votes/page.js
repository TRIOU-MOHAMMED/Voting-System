"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import PollCard from "@/components/poll-card";
import { getMyVotes } from "@/lib/polls"; 
import { useAuth } from "@/context/AuthContext";

export default function MyVotesPage() {
  const [polls, setPolls] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
      return;
    }
    if (isAuthenticated) {
      fetchMyVotes();
    }
  }, [isAuthenticated, loading, router]);

  const fetchMyVotes = async () => {
    try {
      setIsLoading(true);
      const response = await getMyVotes(); 
      const pollsData = response.data.polls.map((poll) => ({
        id: poll.id,
        question: poll.question,
        options: [
          poll.option1,
          poll.option2,
          poll.option3,
          poll.option4,
        ].filter(Boolean),
        endDate: new Date(poll.end_time),
        status: poll.status,
        votes: poll.votes || 0, 
        createdBy: poll.created_by,
      }));
      setPolls(pollsData);
    } catch (err) {
      setError(
        err.response?.data?.error || err.message || "Failed to load your votes"
      );
    } finally {
      setIsLoading(false);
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

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 animate-fade-in flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Votes</h1>
          <p className="text-muted-foreground">
            Track polls you have participated in
          </p>
        </div>
      </div>
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive">
          {error}
        </div>
      )}
      <div className="animate-fade-in">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-card rounded-xl border border-border p-6 animate-pulse"
              >
                <div className="h-6 bg-muted rounded-lg mb-3 w-3/4" />
                <div className="space-y-2 mb-4">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 h-10 bg-muted rounded-lg" />
                  <div className="flex-1 h-10 bg-muted rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : polls.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {polls.map((poll) => (
              <PollCard key={poll.id} {...poll} isAdmin={false} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg
              className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"
              />
            </svg>
            <h3 className="text-lg font-semibold mb-2">You have never voted</h3>
            <p className="text-muted-foreground mb-6">
              Participate in polls to see them here
            </p>
            <a
              href="/polls"
              className="inline-block px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Browse Polls
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
