"use client";
import { useState, useEffect, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getPollById, getPollResults } from "@/lib/polls";
import { useAuth } from "@/context/AuthContext";
import PollChart from "@/components/PollChart";
import io from "socket.io-client";

function page({ params }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const [pollData, setPollData] = useState(null);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState("");
  const { user, isAuthenticated, loading } = useAuth();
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
      console.log("yes", data);
      if (data.pollId == id) {
        setResults(data.results);
      }
    });
    socket.on("poll_closed", (data) => {
      setIsActive(false);
    });

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err.message);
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
        getPollResults(id).catch(() => null), 
      ]);

      setPollData(pollResponse?.data.poll);
      setResults(resultsResponse.data.results);
    } catch (err) {
      setError(
        err.response?.data?.error || err.message || "Failed to load poll"
      );
    } finally {
      setIsLoading(false);
    }
  };
  if (isLoading || !isAuthenticated) {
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
    <div className="flex h-screen bg-background">
      <PollChart poll={pollData} results={results} isActive={isActive} />
    </div>
  );
}

export default page;
