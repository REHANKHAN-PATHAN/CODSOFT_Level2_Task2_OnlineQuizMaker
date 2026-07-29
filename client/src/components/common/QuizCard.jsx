import { Link } from 'react-router-dom'
import { FiClock, FiUser, FiBookOpen, FiPlay } from 'react-icons/fi'
import { getDifficultyColor, getCategoryIcon, truncate } from '../../utils/helpers'

export default function QuizCard({ quiz }) {
  const defaultImage = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop'

  return (
    <div className="card group hover:-translate-y-1 transition-all duration-300">
      <div className="relative overflow-hidden">
        <img
          src={quiz.thumbnail || defaultImage}
          alt={quiz.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(quiz.difficulty)}`}>
            {quiz.difficulty}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-gray-800/90">
            {getCategoryIcon(quiz.category)} {quiz.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary-500 transition-colors">
          {quiz.title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
          {truncate(quiz.description, 80)}
        </p>
        <div className="flex items-center text-sm text-gray-400 mb-4 space-x-4">
          <span className="flex items-center space-x-1">
            <FiBookOpen className="w-4 h-4" />
            <span>{quiz.questions?.length || 0} Qs</span>
          </span>
          <span className="flex items-center space-x-1">
            <FiUser className="w-4 h-4" />
            <span>{quiz.createdBy?.name || 'Unknown'}</span>
          </span>
          <span className="flex items-center space-x-1">
            <FiClock className="w-4 h-4" />
            <span>{quiz.totalAttempts || 0} plays</span>
          </span>
        </div>
        <Link
          to={`/quiz/${quiz._id}`}
          className="flex items-center justify-center space-x-2 btn-primary w-full !rounded-xl"
        >
          <FiPlay className="w-4 h-4" />
          <span>Play Now</span>
        </Link>
      </div>
    </div>
  )
}
