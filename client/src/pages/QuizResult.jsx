import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { formatTime, formatDate } from '../utils/helpers'
import { FiCheckCircle, FiXCircle, FiMinusCircle, FiClock, FiTrendingUp, FiShare2, FiRepeat } from 'react-icons/fi'
import toast from 'react-hot-toast'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export default function QuizResult() {
  const { id } = useParams()
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showReview, setShowReview] = useState(false)

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/results/${id}`)
        if (data.success) setResult(data.data)
      } catch {
        toast.error('Failed to load results')
      } finally {
        setLoading(false)
      }
    }
    fetchResult()
  }, [id])

  const shareResult = () => {
    const url = `${window.location.origin}/quiz/${result.quiz?._id}`
    navigator.clipboard.writeText(url)
    toast.success('Quiz link copied to clipboard!')
  }

  if (loading) return <LoadingSpinner fullScreen />
  if (!result) return null

  const passed = result.percentage >= 60

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-3xl mx-auto px-4 animate-fade-in">
        <div className="card p-8 mb-8 text-center">
          <span className="text-6xl mb-4 block">{passed ? '🎉' : '😔'}</span>
          <h1 className="text-3xl font-bold mb-2">
            {passed ? 'Congratulations!' : 'Keep Trying!'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            {passed ? 'You passed the quiz!' : 'You can do better next time!'}
          </p>

          <div className={`inline-block px-8 py-4 rounded-2xl mb-6 ${
            passed ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
          }`}>
            <p className={`text-5xl font-bold ${passed ? 'text-green-600' : 'text-red-500'}`}>
              {result.percentage}%
            </p>
            <p className={`text-sm ${passed ? 'text-green-600' : 'text-red-500'}`}>
              {passed ? 'PASSED' : 'FAILED'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20">
              <FiCheckCircle className="w-6 h-6 text-green-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-green-600">{result.correctAnswers}</p>
              <p className="text-xs text-gray-500">Correct</p>
            </div>
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20">
              <FiXCircle className="w-6 h-6 text-red-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-red-500">{result.wrongAnswers}</p>
              <p className="text-xs text-gray-500">Wrong</p>
            </div>
            <div className="p-4 rounded-xl bg-gray-100 dark:bg-gray-700">
              <FiMinusCircle className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-gray-600">{result.skippedQuestions}</p>
              <p className="text-xs text-gray-500">Skipped</p>
            </div>
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
              <FiClock className="w-6 h-6 text-blue-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-blue-600">{formatTime(result.timeTaken)}</p>
              <p className="text-xs text-gray-500">Time</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm text-gray-500">
              Score: <span className="font-bold">{result.score}</span> points
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {formatDate(result.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Link to={`/quiz/${result.quiz?._id}`} className="btn-primary flex items-center space-x-2">
            <FiRepeat className="w-4 h-4" />
            <span>Retry Quiz</span>
          </Link>
          <button onClick={shareResult} className="btn-secondary flex items-center space-x-2">
            <FiShare2 className="w-4 h-4" />
            <span>Share Quiz</span>
          </button>
          <Link to="/" className="btn-secondary">
            Back Home
          </Link>
        </div>

        <div className="card p-6">
          <button
            onClick={() => setShowReview(!showReview)}
            className="w-full flex items-center justify-between text-lg font-bold"
          >
            <span className="flex items-center space-x-2">
              <FiTrendingUp className="w-5 h-5 text-primary-500" />
              <span>Detailed Review</span>
            </span>
            <span className="text-primary-500 text-sm">{showReview ? 'Hide' : 'Show'}</span>
          </button>

          {showReview && result.quiz?.questions && (
            <div className="mt-6 space-y-6">
              {result.quiz.questions.map((q, idx) => {
                const answer = result.answers?.[idx]
                const isCorrect = answer?.isCorrect
                const wasSkipped = answer?.selectedAnswer === -1

                return (
                  <div key={idx} className={`p-4 rounded-xl border-l-4 ${
                    isCorrect ? 'border-green-500 bg-green-50 dark:bg-green-900/10' :
                    wasSkipped ? 'border-gray-400 bg-gray-50 dark:bg-gray-700/50' :
                    'border-red-500 bg-red-50 dark:bg-red-900/10'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-medium">Q{idx + 1}. {q.question}</p>
                      {isCorrect ? (
                        <FiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <FiXCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                      )}
                    </div>
                    <div className="space-y-1 text-sm">
                      {q.options.map((opt, optIdx) => {
                        const isUserAnswer = answer?.selectedAnswer === optIdx
                        const isCorrectOption = optIdx === q.correctAnswer
                        let bgClass = ''
                        if (isCorrectOption) bgClass = 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                        else if (isUserAnswer && !isCorrect) bgClass = 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'

                        return (
                          <div key={optIdx} className={`p-2 rounded-lg ${bgClass}`}>
                            <span className="font-medium">{String.fromCharCode(65 + optIdx)}.</span> {opt}
                            {isCorrectOption && <span className="ml-2 text-green-500">✓ Correct</span>}
                            {isUserAnswer && !isCorrect && <span className="ml-2 text-red-500">✗ Your answer</span>}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
