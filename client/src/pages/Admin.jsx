import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import LoadingSpinner from '../components/common/LoadingSpinner'
import StatsCard from '../components/common/StatsCard'
import Modal from '../components/common/Modal'
import { formatDate } from '../utils/helpers'
import { FiTrash2 } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export default function Admin() {
  const [stats, setStats] = useState(null)
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [deleteModal, setDeleteModal] = useState({ open: false, type: '', item: null })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, quizzesRes] = await Promise.all([
          axios.get(`${API_URL}/results/dashboard-stats`),
          axios.get(`${API_URL}/quizzes?limit=50`),
        ])
        if (statsRes.data.success) setStats(statsRes.data.data)
        if (quizzesRes.data.success) setQuizzes(quizzesRes.data.data.quizzes)
      } catch {
        toast.error('Failed to load admin data')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleDeleteQuiz = async () => {
    try {
      const { data } = await axios.delete(`${API_URL}/quizzes/${deleteModal.item._id}`)
      if (data.success) {
        setQuizzes(prev => prev.filter(q => q._id !== deleteModal.item._id))
        toast.success('Quiz deleted!')
        setDeleteModal({ open: false, type: '', item: null })
      }
    } catch {
      toast.error('Failed to delete')
    }
  }

  if (loading) return <LoadingSpinner fullScreen />

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage quizzes and monitor platform activity</p>
      </div>

      <div className="flex space-x-1 mb-8 bg-gray-200 dark:bg-gray-700 p-1 rounded-xl w-fit">
        {['overview', 'quizzes'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-lg font-medium transition-all capitalize ${
              activeTab === tab
                ? 'bg-white dark:bg-gray-800 shadow-sm'
                : 'hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard icon="📚" label="Total Quizzes" value={quizzes.length} color="primary" />
            <StatsCard icon="🎯" label="Total Attempts" value={stats?.totalAttempts || 0} color="green" />
            <StatsCard icon="📈" label="Avg Score" value={`${stats?.averageScore || 0}%`} color="yellow" />
            <StatsCard icon="⏱️" label="Active Users" value="N/A" color="purple" />
          </div>
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            {stats?.recentActivity?.length > 0 ? (
              <div className="space-y-3">
                {stats.recentActivity.map((a, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                    <div>
                      <p className="font-medium">{a.quiz?.title || 'Quiz'}</p>
                      <p className="text-sm text-gray-500">{formatDate(a.createdAt)}</p>
                    </div>
                    <span className="font-bold text-primary-500">{a.percentage}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No recent activity</p>
            )}
          </div>
        </>
      )}

      {activeTab === 'quizzes' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Title</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Category</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Difficulty</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Questions</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Status</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {quizzes.map((quiz) => (
                  <tr key={quiz._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4 font-medium">{quiz.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{quiz.category}</td>
                    <td className="px-6 py-4 text-sm">{quiz.difficulty}</td>
                    <td className="px-6 py-4 text-sm">{quiz.questions?.length || 0}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        quiz.isPublished ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                      }`}>
                        {quiz.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setDeleteModal({ open: true, type: 'quiz', item: quiz })}
                        className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, type: '', item: null })} title="Confirm Delete">
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Are you sure you want to delete "{deleteModal.item?.title}"?
        </p>
        <div className="flex space-x-3">
          <button onClick={() => setDeleteModal({ open: false, type: '', item: null })} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleDeleteQuiz} className="btn-danger flex-1">Delete</button>
        </div>
      </Modal>
    </div>
  )
}
