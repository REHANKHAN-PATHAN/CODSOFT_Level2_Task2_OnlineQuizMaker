import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import { formatDate, formatTime } from '../utils/helpers'
import { FiEye } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export default function Results() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/results`)
        if (data.success) setResults(data.data.results)
      } catch {
        toast.error('Failed to load results')
      } finally {
        setLoading(false)
      }
    }
    fetchResults()
  }, [])

  if (loading) return <LoadingSpinner fullScreen />

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Results</h1>
        <p className="text-gray-500 dark:text-gray-400">View all your quiz attempt results</p>
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon="📊"
          title="No results yet"
          description="Take a quiz to see your results here!"
          actionText="Browse Quizzes"
          actionTo="/quizzes"
        />
      ) : (
        <div className="space-y-4">
          {results.map((result) => (
            <div key={result._id} className="card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold">{result.quiz?.title || 'Quiz'}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(result.createdAt)} · Time: {formatTime(result.timeTaken)}
                </p>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className={`text-2xl font-bold ${
                    result.percentage >= 60 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {result.percentage}%
                  </p>
                  <p className="text-xs text-gray-500">Score</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{result.correctAnswers}/{result.correctAnswers + result.wrongAnswers + result.skippedQuestions}</p>
                  <p className="text-xs text-gray-500">Correct</p>
                </div>
                <Link
                  to={`/result/${result._id}`}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-primary-500"
                >
                  <FiEye className="w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
