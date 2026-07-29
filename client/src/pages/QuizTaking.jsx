import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Modal from '../components/common/Modal'
import QuestionDisplay from '../components/quiz/QuestionDisplay'
import QuizTimer from '../components/quiz/QuizTimer'
import QuizProgress from '../components/quiz/QuizProgress'
import { FiChevronLeft, FiChevronRight, FiSkipForward, FiSend } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export default function QuizTaking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeTaken, setTimeTaken] = useState(0)
  const [isRunning, setIsRunning] = useState(true)
  const [submitModal, setSubmitModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/quizzes/${id}`)
        if (data.success) {
          setQuiz(data.data)
        }
      } catch {
        toast.error('Failed to load quiz')
        navigate('/quizzes')
      } finally {
        setLoading(false)
      }
    }
    fetchQuiz()
  }, [id, navigate])

  useEffect(() => {
    if (!isRunning) return
    const timer = setInterval(() => {
      setTimeTaken(prev => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [isRunning])

  const handleSelectAnswer = (questionIndex, answerIndex) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: answerIndex }))
  }

  const handleSubmit = useCallback(async () => {
    if (submitting || !quiz?.questions) return
    setSubmitting(true)
    setIsRunning(false)
    setSubmitModal(false)

    try {
      const answersArray = quiz.questions.map((q, idx) => ({
        questionIndex: idx,
        selectedAnswer: answers[idx] !== undefined ? answers[idx] : -1,
        isCorrect: answers[idx] === q.correctAnswer,
      }))

      const { data } = await axios.post(`${API_URL}/results`, {
        quizId: quiz._id,
        answers: answersArray,
        timeTaken,
      })

      if (data.success) {
        navigate(`/result/${data.data._id}`)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit quiz')
      setSubmitting(false)
    }
  }, [submitting, quiz, answers, timeTaken, navigate])

  const handleTimeUp = useCallback(() => {
    setIsRunning(false)
    toast.error('Time is up!')
    handleSubmit()
  }, [handleSubmit])

  if (loading) return <LoadingSpinner fullScreen />
  if (!quiz) return null

  const question = quiz.questions[currentIndex]
  const totalQuestions = quiz.questions.length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-4">{quiz.title}</h1>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <QuizProgress current={currentIndex} total={totalQuestions} answers={answers} />
            <QuizTimer
              totalSeconds={(quiz.timeLimit || 30) * 60}
              onTimeUp={handleTimeUp}
              isRunning={isRunning}
            />
          </div>
        </div>

        {/* Question */}
        <div className="card p-8 mb-6">
          <QuestionDisplay
            question={question}
            questionIndex={currentIndex}
            totalQuestions={totalQuestions}
            selectedAnswer={answers[currentIndex]}
            onSelectAnswer={(ans) => handleSelectAnswer(currentIndex, ans)}
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="btn-secondary flex items-center space-x-2 disabled:opacity-50"
          >
            <FiChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                const newAnswers = { ...answers }
                delete newAnswers[currentIndex]
                setAnswers(newAnswers)
                if (currentIndex < totalQuestions - 1) {
                  setCurrentIndex(prev => prev + 1)
                }
              }}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
            >
              <FiSkipForward className="w-4 h-4" />
              <span>Skip</span>
            </button>

            {currentIndex === totalQuestions - 1 ? (
              <button
                onClick={() => setSubmitModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <FiSend className="w-4 h-4" />
                <span>Submit</span>
              </button>
            ) : (
              <button
                onClick={() => setCurrentIndex(prev => Math.min(totalQuestions - 1, prev + 1))}
                className="btn-primary flex items-center space-x-2"
              >
                <span>Next</span>
                <FiChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Question navigator dots */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {quiz.questions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                idx === currentIndex
                  ? 'bg-primary-500 text-white scale-110'
                  : answers[idx] !== undefined
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-300'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Submit Modal */}
      <Modal isOpen={submitModal} onClose={() => setSubmitModal(false)} title="Submit Quiz?">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/20">
              <p className="text-2xl font-bold text-green-600">{Object.keys(answers).length}</p>
              <p className="text-sm text-gray-500">Answered</p>
            </div>
            <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700">
              <p className="text-2xl font-bold text-gray-600">{totalQuestions - Object.keys(answers).length}</p>
              <p className="text-sm text-gray-500">Skipped</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            Time taken: {Math.floor(timeTaken / 60)}m {timeTaken % 60}s
          </p>
          <div className="flex space-x-3">
            <button onClick={() => setSubmitModal(false)} className="btn-secondary flex-1">
              Go Back
            </button>
            <button onClick={handleSubmit} disabled={submitting} className="btn-primary flex-1">
              {submitting ? 'Submitting...' : 'Confirm Submit'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
