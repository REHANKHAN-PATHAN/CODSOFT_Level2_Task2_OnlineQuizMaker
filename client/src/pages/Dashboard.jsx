import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import StatsCard from '../components/common/StatsCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import { formatDate } from '../utils/helpers'
import { FiBook, FiTarget, FiTrendingUp, FiClock } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/results/dashboard-stats`)
        if (data.success) {
          setStats(data.data)
        }
      } catch {
        setStats({ totalQuizzes: 0, totalAttempts: 0, averageScore: 0, recentActivity: [] })
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <LoadingSpinner fullScreen />

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-gray-500 dark:text-gray-400">Here's an overview of your quiz activity</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard icon="📚" label="Quizzes Created" value={stats?.totalQuizzesCreated || 0} color="primary" />
        <StatsCard icon="🎯" label="Total Attempts" value={stats?.totalAttempts || 0} color="green" />
        <StatsCard icon="📈" label="Avg. Score" value={`${stats?.averageScore || 0}%`} color="yellow" />
        <StatsCard icon="⏱️" label="Best Score" value={`${stats?.bestScore || 0}%`} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
            <FiClock className="w-5 h-5 text-primary-500" />
            <span>Recent Activity</span>
          </h2>
          {stats?.recentActivity?.length > 0 ? (
            <div className="space-y-4">
              {stats.recentActivity.map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                  <div>
                    <p className="font-medium">{activity.quiz?.title || 'Quiz'}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(activity.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary-500">{activity.percentage}%</p>
                    <p className="text-xs text-gray-500">{activity.score} pts</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No activity yet. Start by taking a quiz!</p>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/create-quiz" className="flex items-center p-4 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 transition-all">
              <span className="text-2xl mr-4">➕</span>
              <div>
                <p className="font-semibold">Create New Quiz</p>
                <p className="text-sm text-white/80">Build a custom quiz</p>
              </div>
            </Link>
            <Link to="/quizzes" className="flex items-center p-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transition-all">
              <span className="text-2xl mr-4">🔍</span>
              <div>
                <p className="font-semibold">Browse Quizzes</p>
                <p className="text-sm text-white/80">Find quizzes to play</p>
              </div>
            </Link>
            <Link to="/dashboard/quizzes" className="flex items-center p-4 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 transition-all">
              <span className="text-2xl mr-4">📋</span>
              <div>
                <p className="font-semibold">My Quizzes</p>
                <p className="text-sm text-white/80">Manage your quizzes</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}