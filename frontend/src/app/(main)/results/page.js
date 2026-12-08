"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getUserPollsActivity } from "@/lib/polls";

export default function ResultsPage() {
  const [polls, setPolls] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetchAllPolls();
  }, []);

  const fetchAllPolls = async () => {
    try {
      setIsLoading(true);
      const response = await getUserPollsActivity();
      const pollsData = response.data.polls.map((poll) => ({
        id: poll.id,
        question: poll.question,
        endDate: new Date(poll.end_time),
        status: poll.status,
        createdAt: new Date(poll.created_at),
      }));
      setPolls(pollsData);
    } catch (err) {
      setError(
        err.response?.data?.error || err.message || "Failed to load polls"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">Poll Results</h1>
        <p className="text-muted-foreground">
          View results and statistics for all polls
        </p>
      </div>
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive">
          {error}
        </div>
      )}
      <div className="animate-fade-in">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-card rounded-xl border border-border p-6 animate-pulse"
              >
                <div className="h-6 bg-muted rounded-lg mb-3 w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : polls.length > 0 ? (
          <div className="space-y-4">
            {polls.map((poll) => (
              <Link
                key={poll.id}
                href={`/results/${poll.id}`}
                className="block bg-card rounded-xl border border-border p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">
                      {poll.question}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>
                        Created{" "}
                        {Math.floor(
                          (Date.now() - poll.createdAt.getTime()) /
                            (24 * 60 * 60 * 1000)
                        )}{" "}
                        days ago
                      </span>
                      <span>•</span>
                      <span>
                        Ends {new Date(poll.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        poll.status === "active"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {poll.status === "active" ? "Active" : "Closed"}
                    </span>
                    <svg
                      className="w-5 h-5 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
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
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            <h3 className="text-lg font-semibold mb-2">No polls found</h3>
            <p className="text-muted-foreground mb-6">
              There are no polls to display results for
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
