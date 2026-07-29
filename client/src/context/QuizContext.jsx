import { createContext, useContext, useState, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const QuizContext = createContext()

const API_URL = import.meta.env.VITE_API_URL || '/api'

export function QuizProvider({ children }) {
  const [quizzes, setQuizzes] = useState([])
  const [currentQuiz, setCurrentQuiz] = useState(null)
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 })

  const fetchQuizzes = useCallback(async (params = {}) => {
    setLoading(true)
    try {
      const query = new URLSearchParams()
      if (params.search) query.append('search', params.search)
      if (params.category) query.append('category', params.category)
      if (params.difficulty) query.append('difficulty', params.difficulty)
      if (params.sort) query.append('sort', params.sort)
      if (params.page) query.append('page', params.page)
      if (params.limit) query.append('limit', params.limit)

      const { data } = await axios.get(`${API_URL}/quizzes?${query.toString()}`)
      if (data.success) {
        setQuizzes(data.data.quizzes)
        setPagination(data.data.pagination)
      }
    } catch {
      toast.error('Failed to fetch quizzes')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchQuizById = useCallback(async (id) => {
    setLoading(true)
    try {
      const { data } = await axios.get(`${API_URL}/quizzes/${id}`)
      if (data.success) {
        setCurrentQuiz(data.data)
        return data.data
      }
    } catch {
      toast.error('Failed to fetch quiz')
    } finally {
      setLoading(false)
    }
  }, [])

  const createQuiz = async (quizData) => {
    try {
      const { data } = await axios.post(`${API_URL}/quizzes`, quizData)
      if (data.success) {
        toast.success('Quiz created successfully!')
        return data.data
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create quiz')
      return null
    }
  }

  const updateQuiz = async (id, quizData) => {
    try {
      const { data } = await axios.put(`${API_URL}/quizzes/${id}`, quizData)
      if (data.success) {
        toast.success('Quiz updated successfully!')
        return data.data
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update quiz')
      return null
    }
  }

  const deleteQuiz = async (id) => {
    try {
      const { data } = await axios.delete(`${API_URL}/quizzes/${id}`)
      if (data.success) {
        setQuizzes(prev => prev.filter(q => q._id !== id))
        toast.success('Quiz deleted!')
        return true
      }
    } catch {
      toast.error('Failed to delete quiz')
      return false
    }
  }

  const publishQuiz = async (id) => {
    try {
      const { data } = await axios.put(`${API_URL}/quizzes/${id}/publish`)
      if (data.success) {
        toast.success('Quiz published!')
        return data.data
      }
    } catch {
      toast.error('Failed to publish quiz')
      return null
    }
  }

  const unpublishQuiz = async (id) => {
    try {
      const { data } = await axios.put(`${API_URL}/quizzes/${id}/unpublish`)
      if (data.success) {
        toast.success('Quiz unpublished!')
        return data.data
      }
    } catch {
      toast.error('Failed to unpublish quiz')
      return null
    }
  }

  return (
    <QuizContext.Provider value={{
      quizzes,
      currentQuiz,
      loading,
      pagination,
      fetchQuizzes,
      fetchQuizById,
      createQuiz,
      updateQuiz,
      deleteQuiz,
      publishQuiz,
      unpublishQuiz,
      setCurrentQuiz,
    }}>
      {children}
    </QuizContext.Provider>
  )
}

export const useQuiz = () => useContext(QuizContext)
