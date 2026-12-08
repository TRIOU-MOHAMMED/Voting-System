"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import CountdownTimer from "@/components/countdown-timer";
import ChartContainer from "@/components/chart-container";
import ResultBarCard from "@/components/result-bar-card";
import Link from "next/link";
import { getPollById, getPollResults } from "@/lib/polls";
import { useAuth } from "@/context/AuthContext";

export default function ResultsPage({ params }) {
  const { id } = use(params);
  const [pollData, setPollData] = useState(null);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    fetchPollData();
  }, [id]);

  const fetchPollData = async () => {
    try {
      setIsLoading(true);
      const [pollResponse, resultsResponse] = await Promise.all([
        getPollById(id),
        getPollResults(id).catch(() => null),
      ]);

      const poll = pollResponse.data.poll;
      const pollOptions = [
        poll.option1,
        poll.option2,
        poll.option3,
        poll.option4,
      ].filter(Boolean);

      setPollData({
        id: poll.id,
        question: poll.question,
        description: poll.description || "",
        options: pollOptions,
        endDate: new Date(poll.end_time),
        status: poll.status,
        createdAt: new Date(poll.created_at),
      });

      if (resultsResponse?.data) {
        const resultsData = resultsResponse.data;
        setResults({
          results: resultsData.results,
          totalVotes: resultsData.totalVotes,
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.message ||
          "Failed to load poll results"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground">Loading results...</p>
      </div>
    );
  }

  if (error || !pollData) {
    return (
      <div className="text-center">
        <p className="text-destructive mb-4">{error || "Poll not found"}</p>
        <Link href="/results" className="text-primary hover:underline">
          Back to Results
        </Link>
      </div>
    );
  }

  const totalVotes = results?.totalVotes || 0;

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/results"
        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Results
      </Link>
      <div className="bg-card rounded-xl border border-border p-8 animate-fade-in mb-6">
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{pollData.question}</h1>
              {pollData.description && (
                <p className="text-muted-foreground">{pollData.description}</p>
              )}
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                pollData.status === "active"
                  ? "bg-accent/10 text-accent"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {pollData.status === "active" ? "Active" : "Closed"}
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground border-t border-border pt-6">
            <div>
              <p className="font-semibold text-foreground">{totalVotes}</p>
              <p>Total Votes</p>
            </div>
            {pollData.status === "active" && (
              <div>
                <CountdownTimer endDate={pollData.endDate} />
              </div>
            )}
            <div>
              <p className="font-semibold text-foreground">
                Poll ID: {pollData.id}
              </p>
              <p>
                Created{" "}
                {Math.floor(
                  (Date.now() - pollData.createdAt.getTime()) /
                    (24 * 60 * 60 * 1000)
                )}{" "}
                days ago
              </p>
            </div>
          </div>
        </div>
      </div>
      {results && results.results.length > 0 ? (
        <ChartContainer
          title="Poll Results"
          subtitle={`Based on ${totalVotes} total votes`}
        >
          <div className="space-y-4">
            {results.results.map((result, idx) => {
              const isWinning =
                result.votes ===
                  Math.max(...results.results.map((r) => r.votes)) &&
                totalVotes > 0;
              return (
                <ResultBarCard
                  key={idx}
                  option={result.option}
                  votes={result.votes}
                  percentage={result.percentage}
                  isWinning={isWinning}
                  colorIndex={idx}
                />
              );
            })}
          </div>
        </ChartContainer>
      ) : (
        <div className="bg-card rounded-xl border border-border p-8 text-center">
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
          <h3 className="text-lg font-semibold mb-2">No votes yet</h3>
          <p className="text-muted-foreground mb-6">
            This poll hasn't received any votes yet
          </p>
          {pollData.status === "active" && (
            <Link
              href={`/polls/${id}`}
              className="inline-block px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Vote Now
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
