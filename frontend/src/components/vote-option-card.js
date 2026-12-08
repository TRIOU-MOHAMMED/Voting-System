"use client"

export default function VoteOptionCard({ option, isSelected, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative w-full p-6 rounded-xl border-2 transition-all duration-200 group overflow-hidden ${
        isSelected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/50"
      } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <div
        className={`absolute inset-0 bg-linear-to-r from-primary/0 to-primary/5 transition-opacity duration-300 ${
          isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-lg font-semibold text-left">{option}</span>
        <div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            isSelected ? "border-primary bg-primary" : "border-border group-hover:border-primary/50"
          }`}
        >
          {isSelected && (
            <svg className="w-4 h-4 text-primary-foreground animate-fade-in" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>
      </div>
    </button>
  )
}
