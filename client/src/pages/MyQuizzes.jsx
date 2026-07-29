import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import Modal from '../components/common/Modal'
import { formatDate, getDifficultyColor } from '../utils/helpers'
import { FiEdit2, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export default function MyQuizzes() {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteModal, setDeleteModal] = useState({ open: false, quiz: null })
  const [deleting, setDeleting] = useState(false)

  const fetchMyQuizzes = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/quizzes/my-quizzes`)
      if (data.success) setQuizzes(data.data.quizzes)
    } catch {
      toast.error('Failed to load quizzes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchMyQuizzes() }, [])

  const handleDelete = async () => {
    setDeleting(true)
    try {
      const { data } = await axios.delete(`${API_URL}/quizzes/${deleteModal.quiz._id}`)
      if (data.success) {
        setQuizzes(prev => prev.filter(q => q._id !== deleteModal.quiz._id))
        toast.success('Quiz deleted!')
        setDeleteModal({ open: false, quiz: null })
      }
    } catch {
      toast.error('Failed to delete quiz')
    } finally {
      setDeleting(false)
    }
  }

  const togglePublish = async (quiz) => {
    try {
      const endpoint = quiz.isPublished ? 'unpublish' : 'publish'
      const { data } = await axios.put(`${API_URL}/quizzes/${quiz._id}/${endpoint}`)
      if (data.success) {
        setQuizzes(prev => prev.map(q => q._id === quiz._id ? { ...q, isPublished: !q.isPublished } : q))
        toast.success(quiz.isPublished ? 'Quiz unpublished' : 'Quiz published!')
      }
    } catch {
      toast.error('Failed to update quiz')
    }
  }

  if (loading) return <LoadingSpinner fullScreen />

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Quizzes</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your created quizzes</p>
        </div>
        <Link to="/create-quiz" className="btn-primary">+ Create Quiz</Link>
      </div>

      {quizzes.length === 0 ? (
        <EmptyState
          icon="📝"
          title="No quizzes yet"
          description="Create your first quiz and share it with the world!"
          actionText="Create Quiz"
          actionTo="/create-quiz"
        />
      ) : (
        <div className="space-y-4">
          {quizzes.map((quiz) => (
            <div key={quiz._id} className="card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-bold">{quiz.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getDifficultyColor(quiz.difficulty)}`}>
                    {quiz.difficulty}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    quiz.isPublished ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                  }`}>
                    {quiz.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {quiz.questions?.length || 0} questions · {quiz.category} · Created {formatDate(quiz.createdAt)}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => togglePublish(quiz)}
                  className={`p-2 rounded-lg transition-colors ${
                    quiz.isPublished ? 'hover:bg-yellow-100 dark:hover:bg-yellow-900/30 text-yellow-600' : 'hover:bg-green-100 dark:hover:bg-green-900/30 text-green-600'
                  }`}
                  title={quiz.isPublished ? 'Unpublish' : 'Publish'}
                >
                  {quiz.isPublished ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
                <Link to={`/edit-quiz/${quiz._id}`} className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 transition-colors">
                  <FiEdit2 className="w-5 h-5" />
                </Link>
                <button
                  onClick={() => setDeleteModal({ open: true, quiz })}
                  className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors"
                >
                  <FiTrash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, quiz: null })} title="Delete Quiz">
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Are you sure you want to delete "<strong>{deleteModal.quiz?.title}</strong>"? This action cannot be undone.
        </p>
        <div className="flex space-x-3">
          <button onClick={() => setDeleteModal({ open: false, quiz: null })} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleDelete} disabled={deleting} className="btn-danger flex-1">
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </Modal>
    </div>
  )
}