"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";
import FlipClockPollWidget from "./FlipClockWidget";
import { useEffect, useState } from "react";

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b"];

export default function PollDashboard({ poll, results, isActive }) {
  const activeOptions = results
    .filter((r) => r.option)
    .map((r) => ({
      name: r.option,
      votes: r.votes,
      percentage: r.percentage,
    }));

  const totalVotes = results.reduce((sum, r) => sum + r.votes, 0);
  const timeRemaining = new Date(poll.end_time) - new Date();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 w-full">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {poll.question}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span>
              Created: {format(new Date(poll.created_at), "MMM dd, yyyy HH:mm")}
            </span>
            <span className="flex items-center gap-1">
              <span>Status:</span>
              <span
                className={`text-xs px-2 py-1 rounded-full font-semibold ${
                  isActive
                    ? "bg-emerald-500 text-white"
                    : "bg-red-500 text-white"
                }`}
              >
                {isActive ? "Active" : "Closed"}
              </span>
            </span>

            {isActive && (
              <span>
                Ends: {format(new Date(poll.end_time), "MMM dd, yyyy HH:mm")}
              </span>
            )}
          </div>
        </div>

        <div className="mb-8">
          <FlipClockPollWidget poll={poll} results={results} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Votes by Option</CardTitle>
              <CardDescription>
                Total vote distribution across options
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={activeOptions}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="votes" fill="#3b82f6">
                    {activeOptions.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vote Distribution</CardTitle>
              <CardDescription>Percentage breakdown of votes</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={activeOptions}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="votes"
                  >
                    {activeOptions.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} votes`} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Detailed Results</CardTitle>
            <CardDescription>
              Complete breakdown of all voting options
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeOptions.map((option, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-foreground">
                      {option.name}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {option.votes} votes ({option.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${option.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}