import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import QuizCard from '../components/common/QuizCard'
import { QuizCardSkeleton } from '../components/common/Skeleton'
import { FiZap, FiTarget, FiBarChart2, FiShare2, FiLayers, FiMoon } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || '/api'

const features = [
  { icon: '📝', title: 'Create Quizzes', description: 'Build custom quizzes with multiple questions, options, and categories.' },
  { icon: '🎯', title: 'Take Quizzes', description: 'Challenge yourself with quizzes on thousands of topics.' },
  { icon: '📊', title: 'Track Progress', description: 'Monitor your performance with detailed analytics and statistics.' },
  { icon: '🔗', title: 'Share with Friends', description: 'Share your quizzes and challenge friends to beat your score.' },
  { icon: '🏷️', title: 'Multiple Categories', description: 'Explore quizzes across science, tech, history, sports, and more.' },
  { icon: '🌙', title: 'Dark Mode', description: 'Easy on the eyes with built-in dark mode support.' },
]

export default function Home() {
  const [popularQuizzes, setPopularQuizzes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/quizzes/popular?limit=4`)
        if (data.success) {
          setPopularQuizzes(data.data)
        }
      } catch {
        // Silently fail - section just won't show
      } finally {
        setLoading(false)
      }
    }
    fetchPopular()
  }, [])

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-purple-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Master Any Subject with{' '}
              <span className="text-yellow-300">QuizMaster</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8">
              Create, share, and take interactive quizzes. Challenge yourself, learn new things, and track your progress.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/quizzes" className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl">
                Explore Quizzes
              </Link>
              <Link to="/create-quiz" className="border-2 border-white/50 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
                Create Quiz
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-50 dark:bg-gray-900" style={{ clipPath: 'ellipse(80% 100% at 50% 100%)' }} />
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Powerful features to create, share, and take quizzes like never before.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="card p-8 text-center hover:-translate-y-1 transition-all duration-300">
                <span className="text-5xl mb-4 block">{feature.icon}</span>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-500 dark:text-gray-400">Get started in three simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create Your Quiz', desc: 'Design quizzes with custom questions, multiple choice options, and categories.' },
              { step: '02', title: 'Share with Others', desc: 'Publish your quiz and share the link with friends, students, or the community.' },
              { step: '03', title: 'Learn & Improve', desc: 'Take quizzes, get instant results, and track your progress over time.' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Quizzes */}
      {popularQuizzes.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Popular Quizzes</h2>
                <p className="text-gray-500 dark:text-gray-400">Trending quizzes loved by our community</p>
              </div>
              <Link to="/quizzes" className="hidden sm:block btn-primary !rounded-xl">
                View All
              </Link>
            </div>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => <QuizCardSkeleton key={i} />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {popularQuizzes.map((quiz) => (
                  <QuizCard key={quiz._id} quiz={quiz} />
                ))}
              </div>
            )}
            <div className="sm:hidden mt-8 text-center">
              <Link to="/quizzes" className="btn-primary !rounded-xl">View All Quizzes</Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Challenge Yourself?</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Join thousands of learners who are mastering new topics every day with QuizMaster.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl">
                Get Started Free
              </Link>
              <Link to="/quizzes" className="border-2 border-white/50 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
                Browse Quizzes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
