import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import QuestionForm from '../components/quiz/QuestionForm'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { categories, difficulties } from '../utils/helpers'
import { FiPlus, FiSave, FiSend } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || '/api'

const defaultQuestion = {
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  marks: 1,
}

export default function CreateQuiz() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General Knowledge',
    difficulty: 'Medium',
    thumbnail: '',
    questions: [{ ...defaultQuestion, options: ['', '', '', ''] }],
  })

  useEffect(() => {
    if (isEdit) {
      const fetchQuiz = async () => {
        try {
          const { data } = await axios.get(`${API_URL}/quizzes/${id}`)
          if (data.success) {
            const q = data.data
            setFormData({
              title: q.title,
              description: q.description || '',
              category: q.category,
              difficulty: q.difficulty,
              thumbnail: q.thumbnail || '',
              questions: q.questions.length > 0 ? q.questions : [{ ...defaultQuestion, options: ['', '', '', ''] }],
            })
          }
        } catch {
          toast.error('Failed to load quiz')
          navigate('/dashboard/quizzes')
        } finally {
          setLoading(false)
        }
      }
      fetchQuiz()
    }
  }, [id, isEdit, navigate])

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleQuestionChange = (index, updatedQuestion) => {
    const newQuestions = [...formData.questions]
    newQuestions[index] = updatedQuestion
    setFormData(prev => ({ ...prev, questions: newQuestions }))
  }

  const addQuestion = () => {
    setFormData(prev => ({
      ...prev,
      questions: [...prev.questions, { ...defaultQuestion, options: ['', '', '', ''] }],
    }))
  }

  const deleteQuestion = (index) => {
    if (formData.questions.length <= 1) {
      toast.error('Quiz must have at least one question')
      return
    }
    setFormData(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index),
    }))
  }

  const moveQuestion = (from, to) => {
    if (to < 0 || to >= formData.questions.length) return
    const newQuestions = [...formData.questions]
    const [moved] = newQuestions.splice(from, 1)
    newQuestions.splice(to, 0, moved)
    setFormData(prev => ({ ...prev, questions: newQuestions }))
  }

  const validate = () => {
    if (!formData.title.trim()) {
      toast.error('Quiz title is required')
      return false
    }
    if (formData.questions.length === 0) {
      toast.error('Add at least one question')
      return false
    }
    for (let i = 0; i < formData.questions.length; i++) {
      const q = formData.questions[i]
      if (!q.question.trim()) {
        toast.error(`Question ${i + 1}: Question text is required`)
        return false
      }
      for (let j = 0; j < 4; j++) {
        if (!q.options[j]?.trim()) {
          toast.error(`Question ${i + 1}: Option ${String.fromCharCode(65 + j)} is required`)
          return false
        }
      }
    }
    return true
  }

  const handleSave = async (isPublished) => {
    if (!validate()) return
    setSaving(true)
    try {
      const payload = { ...formData, isPublished }
      let result
      if (isEdit) {
        const { data } = await axios.put(`${API_URL}/quizzes/${id}`, payload)
        result = data
      } else {
        const { data } = await axios.post(`${API_URL}/quizzes`, payload)
        result = data
      }
      if (result.success) {
        toast.success(isPublished ? 'Quiz published!' : 'Quiz saved as draft!')
        navigate('/dashboard/quizzes')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save quiz')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingSpinner fullScreen />

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{isEdit ? 'Edit Quiz' : 'Create New Quiz'}</h1>
        <p className="text-gray-500 dark:text-gray-400">
          {isEdit ? 'Update your quiz details and questions' : 'Design your quiz with questions and options'}
        </p>
      </div>

      <div className="space-y-6">
        {/* Quiz Details */}
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Quiz Details</h2>
          <div className="space-y-4">
            <div>
              <label className="label">Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => updateFormData('title', e.target.value)}
                className="input-field"
                placeholder="Enter quiz title"
              />
            </div>
            <div>
              <label className="label">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => updateFormData('description', e.target.value)}
                className="input-field"
                rows={3}
                placeholder="Describe your quiz..."
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="label">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => updateFormData('category', e.target.value)}
                  className="input-field"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Difficulty</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => updateFormData('difficulty', e.target.value)}
                  className="input-field"
                >
                  {difficulties.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Thumbnail URL (optional)</label>
                <input
                  type="url"
                  value={formData.thumbnail}
                  onChange={(e) => updateFormData('thumbnail', e.target.value)}
                  className="input-field"
                  placeholder="https://..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Questions ({formData.questions.length})</h2>
            <button onClick={addQuestion} className="btn-primary !py-2 !px-4 flex items-center space-x-2 text-sm">
              <FiPlus className="w-4 h-4" />
              <span>Add Question</span>
            </button>
          </div>
          <div className="space-y-4">
            {formData.questions.map((q, idx) => (
              <QuestionForm
                key={idx}
                question={q}
                index={idx}
                onChange={handleQuestionChange}
                onDelete={deleteQuestion}
                onMoveUp={(i) => moveQuestion(i, i - 1)}
                onMoveDown={(i) => moveQuestion(i, i + 1)}
                totalQuestions={formData.questions.length}
              />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4 pb-8">
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="btn-secondary flex items-center space-x-2"
          >
            <FiSave className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Draft'}</span>
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="btn-primary flex items-center space-x-2"
          >
            <FiSend className="w-4 h-4" />
            <span>{saving ? 'Publishing...' : 'Publish Quiz'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}