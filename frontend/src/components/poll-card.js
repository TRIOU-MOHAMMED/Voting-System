"use client";
import { checkVote } from "@/lib/polls";
import Link from "next/link";
import { useEffect, useState } from "react";
import CountdownTimer from "./countdown-timer";
import { io } from "socket.io-client";

export default function PollCard({
  id,
  question,
  options,
  endDate,
  status,
  votes,
  isAdmin = false,
}) {
  const [isEnded, setIsEnded] = useState(status === "closed");
  const [hasVoted, setHasVoted] = useState(false);
  useEffect(() => {
    console.log("Setting up socket connection...");
    const socket = io("http://localhost:5000", {
      transports: ["websocket"], 
    });
    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
      socket.emit("joinPoll", id); 
    });
    socket.on("poll_closed", (data) => {
      console.log("Poll closed event received:", data);
      if (data.pollId === id) {
        setIsEnded(true);
      }
    });
    socket.on("connect_error", (err) => {
      console.error("Socket connect error:", err);
    });
    return () => {
      console.log("Disconnecting socket");
      socket.disconnect();
    };
  }, []); 
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await checkVote(id);
    console.log(res.data.voted);
    setHasVoted(res.data.voted);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 hover:border-accent/50 transition-all duration-200 hover:shadow-md">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">
            {question}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium ${
                isEnded
                  ? "bg-muted text-muted-foreground"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              {isEnded ? "Closed" : "Active"}
            </span>
            <span className="text-xs text-muted-foreground">
              <CountdownTimer endDate={endDate} />
            </span>
            <span className="text-xs text-muted-foreground">{votes} votes</span>
          </div>
        </div>
      </div>
      <div className="mb-4 space-y-2">
        {options.slice(0, 2).map((option, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary/50" />
            {option}
          </div>
        ))}
        {options.length > 2 && (
          <p className="text-xs text-muted-foreground">
            +{options.length - 2} more options
          </p>
        )}
      </div>
      <div className="flex items-center gap-2">
        {isAdmin && (
          <Link
            href={`/my-polls/${id}`}
            className="flex-1 px-4 py-2 text-sm rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-center font-medium"
          >
            View Details
          </Link>
        )}
        {!isAdmin && !isEnded && !hasVoted && (
          <Link
            href={`/polls/${id}?vote=true`}
            className="flex-1 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center font-medium"
            title="Vote for this poll"
          >
            Vote
          </Link>
        )}
        {!isAdmin && !isEnded && hasVoted && (
          <Link
            href={`/polls/${id}/room`}
            className="flex-1 px-4 py-2 text-sm rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-center font-medium"
            title="Join the live room to view real-time results"
          >
            Join Room
          </Link>
        )}
        {!isAdmin && isEnded && (
          <Link
            href={`/my-polls/${id}`}
            className="flex-1 px-4 py-2 text-sm rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-center font-medium"
          >
            View Details
          </Link>
        )}
        {isAdmin && (
          <button className="px-3 py-2 text-sm rounded-lg border border-border hover:bg-muted transition-colors">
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
                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
