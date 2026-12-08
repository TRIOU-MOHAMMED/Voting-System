"use client";

import { useState, useEffect, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getPollById, getPollResults } from "@/lib/polls";
import { useAuth } from "@/context/AuthContext";
import PollChart from "@/components/PollChart";
import io from "socket.io-client";

function Page({ params }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const [pollData, setPollData] = useState(null);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState("");
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    fetchPollData();
  }, [id, searchParams]);

  useEffect(() => {
    const socket = io("http://localhost:5000", {
      transports: ["websocket", "polling"],
    });

    socket.emit("joinPoll", id);

    socket.on("poll_updated", (data) => {
      if (data.pollId == id) {
        setResults(data.results);
      }
    });

    socket.on("poll_closed", () => {
      setIsActive(false);
    });

    return () => {
      socket.emit("leavePoll", id);
      socket.disconnect();
    };
  }, [id]);

  const fetchPollData = async () => {
    try {
      setIsLoading(true);
      const [pollResponse, resultsResponse] = await Promise.all([
        getPollById(id),
        getPollResults(id).catch((err) => {
          if (err.response?.status === 403) {
            setError(
              err.response?.data?.error ||
                "You must vote on this poll to view live results"
            );
          } else {
            setError(
              err.response?.data?.error ||
                err.message ||
                "Failed to load poll results"
            );
          }
          return null;
        }),
      ]);

      if (pollResponse?.data?.poll) {
        setPollData(pollResponse.data.poll);
        if (pollResponse.data.poll.status === "closed") {
          setIsActive(false);
        }
      }

      if (resultsResponse?.data?.results) {
        setResults(resultsResponse.data.results);
      }
    } catch (err) {
      setError(
        err.response?.data?.error || err.message || "Failed to load poll"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex h-screen bg-background items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex h-screen bg-background items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading poll...</p>
        </div>
      </div>
    );
  }

  if (error || !pollData || !results) {
    return (
      <div className="flex h-screen bg-background items-center justify-center">
        <div className="text-center max-w-md px-4">
          <p className="text-destructive mb-4">
            {error || "You are not allowed to view this poll's live results"}
          </p>
          <button
            onClick={() => router.push(`/polls/${id}`)}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Back to Poll
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <PollChart poll={pollData} results={results} isActive={isActive} />
    </div>
  );
}

export default Page;
