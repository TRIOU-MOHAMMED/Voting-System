"use client";

import { useState, useEffect } from "react";

export default function FlipPollWidget({ poll, results }) {
  const activeOptions = results
    .filter((r) => r.option)
    .map((r) => ({
      name: r.option,
      votes: r.votes,
      id: r.id || r.option,
    }));

  const totalVotes = results.reduce((sum, r) => sum + r.votes, 0);

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm w-full">
      <div className="text-center mb-10 pb-6 border-b">
        <div className="text-6xl font-bold text-gray-900 tracking-tight mb-2">
          <FlipNumber value={totalVotes} isLarge={true} />
        </div>
        <div className="text-sm text-gray-600">Total Votes</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {activeOptions.map((option, index) => {
          const percentage =
            totalVotes > 0
              ? ((option.votes / totalVotes) * 100).toFixed(1)
              : "0.0";

          return (
            <div
              key={option.id}
              className="flex flex-col items-center p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                  <span className="text-sm font-bold text-blue-700">
                    {index + 1}
                  </span>
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-800 text-sm">
                    {option.name}
                  </div>
                  <div className="text-xs text-gray-500">{percentage}%</div>
                </div>
              </div>
              <div className="text-center w-full">
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  <FlipNumber value={option.votes} isLarge={false} />
                </div>
                <div className="text-sm text-gray-500">votes</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FlipNumber({ value, isLarge = false }) {
  const [displayValue, setDisplayValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (value !== displayValue) {
      setPrevValue(displayValue);
      setIsAnimating(true);

      const timer = setTimeout(() => {
        setDisplayValue(value);
        setIsAnimating(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [value, displayValue]);

  const sizeClass = isLarge ? "h-20 text-6xl" : "h-12 text-2xl";

  return (
    <div className={`relative ${sizeClass} overflow-hidden`}>
      <div
        className={`absolute inset-0 flex items-center justify-center font-bold transition-all duration-300 ${
          isAnimating
            ? "transform -translate-y-full opacity-0"
            : "translate-y-0 opacity-0"
        }`}
      >
        {prevValue.toLocaleString()}
      </div>
      <div
        className={`absolute inset-0 flex items-center justify-center font-bold transition-all duration-300 ${
          isAnimating
            ? "transform translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        {displayValue.toLocaleString()}
      </div>
      <div
        className={`absolute inset-0 flex items-center justify-center font-bold transition-all duration-300 ${
          isAnimating
            ? "transform translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        }`}
      >
        {value.toLocaleString()}
      </div>
    </div>
  );
}