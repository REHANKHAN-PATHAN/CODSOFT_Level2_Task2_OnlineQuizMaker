export default function QuestionDisplay({ question, questionIndex, totalQuestions, selectedAnswer, onSelectAnswer, showCorrect = false }) {
  const optionLabels = ['A', 'B', 'C', 'D']

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Question {questionIndex + 1} of {totalQuestions}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
          {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
        </span>
      </div>

      <h2 className="text-xl font-bold mb-8 text-gray-800 dark:text-gray-100">
        {question.question}
      </h2>

      <div className="space-y-3">
        {question.options.map((option, idx) => {
          const isSelected = selectedAnswer === idx
          const isCorrect = idx === question.correctAnswer
          let optionClass = 'border-gray-200 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20'

          if (showCorrect) {
            if (isCorrect) {
              optionClass = 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
            } else if (isSelected && !isCorrect) {
              optionClass = 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
            }
          } else if (isSelected) {
            optionClass = 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 ring-2 ring-primary-500'
          }

          return (
            <button
              key={idx}
              onClick={() => !showCorrect && onSelectAnswer(idx)}
              disabled={showCorrect}
              className={`w-full flex items-center p-4 rounded-xl border-2 transition-all duration-200 text-left ${optionClass} ${showCorrect ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 font-bold text-sm mr-4">
                {optionLabels[idx]}
              </span>
              <span className="text-gray-700 dark:text-gray-300">{option}</span>
              {showCorrect && isCorrect && (
                <span className="ml-auto text-green-500 text-xl">✓</span>
              )}
              {showCorrect && isSelected && !isCorrect && (
                <span className="ml-auto text-red-500 text-xl">✗</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
