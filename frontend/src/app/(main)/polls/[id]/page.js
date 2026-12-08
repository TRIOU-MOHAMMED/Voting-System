"use client";

import { useState, useEffect, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import CountdownTimer from "@/components/countdown-timer";
import VoteOptionCard from "@/components/vote-option-card";
import Link from "next/link";
import { getPollById, getPollResults } from "@/lib/polls";
import { vote } from "@/lib/votes";

export default function PollDetailsPage({ params }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const [pollData, setPollData] = useState(null);
  const [results, setResults] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [voteError, setVoteError] = useState("");

  useEffect(() => {
    fetchPollData();
    if (searchParams.get("vote") === "true") {
      setIsVoting(true);
    }
  }, [id, searchParams]);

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
      console.log("this is pollResponse", pollResponse);
      console.log("getPollResults", resultsResponse);

      setPollData({
        id: poll.id,
        question: poll.question,
        description: poll.description || "",
        options: pollOptions,
        endDate: new Date(poll.end_time),
        status: poll.status,
        createdBy: poll.created_by,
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
        err.response?.data?.error || err.message || "Failed to load poll"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleVote = async () => {
    if (!selectedOption) {
      setVoteError("Please select an option");
      return;
    }

    try {
      setVoteError("");
      await vote({
        poll_id: parseInt(id),
        option_selected: selectedOption,
      });

      setHasVoted(true);
      setIsVoting(false);
      setSelectedOption(null);
      setTimeout(async () => {
        await fetchPollData();
      }, 500);
    } catch (err) {
      setVoteError(
        err.response?.data?.error || err.message || "Failed to submit vote"
      );
    }
  };

  if (isLoading) {
    return (
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground">Loading poll...</p>
      </div>
    );
  }

  if (error || !pollData) {
    return (
      <div className="text-center">
        <p className="text-destructive mb-4">{error || "Poll not found"}</p>
        <Link href="/polls" className="text-primary hover:underline">
          Back to Polls
        </Link>
      </div>
    );
  }

  const totalVotes = results?.totalVotes || 0;

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        href="/polls"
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
        Back to Polls
      </Link>
      <div className="bg-card rounded-xl border border-border p-8 animate-fade-in">
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{pollData.question}</h1>
              <p className="text-muted-foreground">{pollData.description}</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
                pollData.status === "active"
                  ? "bg-primary text-primary-foreground"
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
            <div>
              <CountdownTimer endDate={pollData.endDate} />
            </div>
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
        {isVoting && !hasVoted && pollData.status === "active" && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Select your choice:</h2>
            <div className="space-y-4 mb-6">
              {pollData.options.map((option, idx) => (
                <VoteOptionCard
                  key={idx}
                  option={option}
                  isSelected={selectedOption === option}
                  onClick={() => setSelectedOption(option)}
                  disabled={false}
                />
              ))}
            </div>
            {voteError && (
              <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {voteError}
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsVoting(false);
                  setSelectedOption(null);
                  setVoteError("");
                }}
                className="px-6 py-3 rounded-lg border border-border text-foreground hover:bg-muted transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleVote}
                disabled={!selectedOption}
                className="flex-1 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors font-medium"
              >
                Submit Vote
              </button>
            </div>
          </div>
        )}
        {(!isVoting || hasVoted) && (
          <div className="space-y-6 mb-8">
            {pollData.options.map((option, idx) => {
              const result = results?.results?.find((r) => r.option === option);
              const votes = result?.votes || 0;
              const percentage = result?.percentage || 0;
              const maxVotes =
                results?.results?.length > 0
                  ? Math.max(...results.results.map((r) => r.votes))
                  : 0;
              const isWinning = votes === maxVotes && totalVotes > 0;

              return (
                <div
                  key={idx}
                  className={`${
                    isWinning ? "ring-2 ring-accent/50 p-4 rounded-lg" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{option}</h3>
                    <span className="text-sm font-medium">
                      {votes} votes{" "}
                      <span className="text-muted-foreground">
                        ({percentage}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        idx === 0
                          ? "bg-chart-1"
                          : idx === 1
                          ? "bg-chart-2"
                          : idx === 2
                          ? "bg-chart-3"
                          : "bg-chart-4"
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <div className="flex gap-3 pt-6 border-t border-border">
          {!hasVoted && !isVoting && pollData.status === "active" && (
            <button
              onClick={() => setIsVoting(true)}
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Vote Now
            </button>
          )}
          <button className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors">
            Share
          </button>
        </div>

        {hasVoted && (
          <div className="mt-4 p-3 rounded-lg bg-accent/10 border border-accent/20 text-sm text-foreground">
            You have already participated in this poll. You can still view the live
            results above.
          </div>
        )}
      </div>
    </div>
  );
}
