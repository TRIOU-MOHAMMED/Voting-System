"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import OptionInput from "@/components/option-input"
import Link from "next/link"
import { createPoll } from "@/lib/polls"
import SuccessCreatedPoll from "@/components/success-created-poll"

export default function CreatePollPage() {
  const [question, setQuestion] = useState("")
  const [options, setOptions] = useState(["", ""])
  const [endDate, setEndDate] = useState("")
  const [description, setDescription] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState("")
  const router = useRouter()

  const handleOptionChange = (index, value) => {
    const newOptions = [...options]
    newOptions[index] = value
    setOptions(newOptions)
  }

  const handleAddOption = () => {
    if (options.length < 4) {
      setOptions([...options, ""])
    }
  }

  const handleRemoveOption = (index) => {
    setOptions(options.filter((_, i) => i !== index))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!question.trim()) {
      newErrors.question = "Poll question is required"
    }

    const filledOptions = options.filter((o) => o.trim())
    if (filledOptions.length < 2) {
      newErrors.options = "At least 2 options are required"
    }

    if (!endDate) {
      newErrors.endDate = "End date is required"
    } else if (new Date(endDate) <= new Date()) {
      newErrors.endDate = "End date must be in the future"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      const filledOptions = options.filter((o) => o.trim())
      const pollData = {
        question: question.trim(),
        option1: filledOptions[0],
        option2: filledOptions[1],
        option3: filledOptions[2] || null,
        option4: filledOptions[3] || null,
        end_time: new Date(endDate).toISOString(),
        description: description.trim() || null
      }

      const response = await createPoll(pollData)
      
      if (response.data.success) {
        setSuccess(true)
        setTimeout(() => {
          router.push("/polls")
        }, 2000)
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Failed to create poll. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return <SuccessCreatedPoll />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">Create New Poll</h1>
        <p className="text-muted-foreground">
          Design an interactive poll and gather responses
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-card rounded-xl border border-border p-8 animate-fade-in space-y-8"
      >
        <div>
          <label
            htmlFor="question"
            className="block text-sm font-semibold mb-3"
          >
            Poll Question
          </label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What would you like to ask?"
            className={`w-full px-4 py-3 rounded-lg bg-input border ${
              errors.question ? "border-destructive" : "border-border"
            } text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 resize-none`}
            rows="3"
          />
          {errors.question && (
            <p className="text-destructive text-sm mt-2">{errors.question}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-semibold mb-3"
          >
            Description{" "}
            <span className="text-muted-foreground font-normal">
              (Optional)
            </span>
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more context or details about this poll..."
            className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 resize-none"
            rows="2"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-3">
            Poll Options{" "}
            {errors.options && (
              <span className="text-destructive">- {errors.options}</span>
            )}
          </label>
          <div className="space-y-3">
            {options.map((option, idx) => (
              <OptionInput
                key={idx}
                index={idx}
                value={option}
                onChange={handleOptionChange}
                onRemove={handleRemoveOption}
                canRemove={options.length > 2}
              />
            ))}
          </div>
          {options.length < 4 && (
            <button
              type="button"
              onClick={handleAddOption}
              className="mt-4 px-4 py-2 text-sm rounded-lg border border-dashed border-primary/50 text-primary hover:border-primary hover:bg-primary/5 transition-colors font-medium"
            >
              + Add Option
            </button>
          )}
        </div>
        <div>
          <label htmlFor="endDate" className="block text-sm font-semibold mb-3">
            Poll Duration
          </label>
          <input
            id="endDate"
            type="datetime-local"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg bg-input border ${
              errors.endDate ? "border-destructive" : "border-border"
            } text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200`}
          />
          {errors.endDate && (
            <p className="text-destructive text-sm mt-2">{errors.endDate}</p>
          )}
          <p className="text-xs text-muted-foreground mt-2">
            When should this poll close?
          </p>
        </div>
        {error && (
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
            {error}
          </div>
        )}
        <div className="flex gap-3 pt-6 border-t border-border">
          <Link
            href="/polls"
            className="flex-1 px-6 py-3 rounded-lg border border-border text-foreground hover:bg-muted transition-colors text-center font-medium"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors font-medium flex items-center justify-center gap-2"
          >
            {isLoading && (
              <svg
                className="w-4 h-4 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            )}
            {isLoading ? "Creating Poll..." : "Create Poll"}
          </button>
        </div>
      </form>
    </div>
  );
}
