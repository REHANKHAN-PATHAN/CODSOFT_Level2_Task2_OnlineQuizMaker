import { FiTrash2, FiArrowUp, FiArrowDown } from 'react-icons/fi'

export default function QuestionForm({ question, index, onChange, onDelete, onMoveUp, onMoveDown, totalQuestions }) {
  const handleChange = (field, value) => {
    onChange(index, { ...question, [field]: value })
  }

  const handleOptionChange = (optIndex, value) => {
    const newOptions = [...question.options]
    newOptions[optIndex] = value
    handleChange('options', newOptions)
  }

  return (
    <div className="card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          Question {index + 1}
        </h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onMoveUp(index)}
            disabled={index === 0}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 transition-colors"
          >
            <FiArrowUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => onMoveDown(index)}
            disabled={index === totalQuestions - 1}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 transition-colors"
          >
            <FiArrowDown className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(index)}
            className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="label">Question Text *</label>
          <textarea
            value={question.question}
            onChange={(e) => handleChange('question', e.target.value)}
            className="input-field"
            rows={2}
            placeholder="Enter your question..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option, optIndex) => (
            <div key={optIndex}>
              <label className="label">
                Option {String.fromCharCode(65 + optIndex)} *
              </label>
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(optIndex, e.target.value)}
                className="input-field"
                placeholder={`Option ${String.fromCharCode(65 + optIndex)}`}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Correct Answer *</label>
            <select
              value={question.correctAnswer}
              onChange={(e) => handleChange('correctAnswer', parseInt(e.target.value))}
              className="input-field"
            >
              {question.options.map((opt, idx) => (
                <option key={idx} value={idx}>
                  Option {String.fromCharCode(65 + idx)}: {opt || '(empty)'}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Marks</label>
            <input
              type="number"
              value={question.marks}
              onChange={(e) => handleChange('marks', parseInt(e.target.value) || 1)}
              className="input-field"
              min={1}
              max={100}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
