export default function QuizProgress({ current, total, answers }) {
  const progress = ((current + 1) / total) * 100

  return (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          Progress
        </span>
        <span className="text-sm font-medium text-primary-500">
          {Object.keys(answers).length} / {total} answered
        </span>
      </div>
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-500 to-purple-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex mt-3 space-x-1">
        {Array.from({ length: total }).map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 flex-1 rounded-full transition-all ${
              idx === current
                ? 'bg-primary-500'
                : answers[idx] !== undefined
                ? 'bg-green-400'
                : 'bg-gray-200 dark:bg-gray-700'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
