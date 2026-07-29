import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🧠</span>
              <span className="text-white text-2xl font-bold">QuizMaster</span>
            </Link>
            <p className="text-sm text-gray-400">
              Create, share, and take quizzes on any topic. Challenge yourself and learn something new every day.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link to="/quizzes" className="hover:text-primary-400 transition-colors">Browse Quizzes</Link></li>
              <li><Link to="/create-quiz" className="hover:text-primary-400 transition-colors">Create Quiz</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/quizzes?category=Science" className="hover:text-primary-400 transition-colors">Science</Link></li>
              <li><Link to="/quizzes?category=Technology" className="hover:text-primary-400 transition-colors">Technology</Link></li>
              <li><Link to="/quizzes?category=History" className="hover:text-primary-400 transition-colors">History</Link></li>
              <li><Link to="/quizzes?category=Sports" className="hover:text-primary-400 transition-colors">Sports</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="text-gray-400">Help Center</span></li>
              <li><span className="text-gray-400">Privacy Policy</span></li>
              <li><span className="text-gray-400">Terms of Service</span></li>
              <li><span className="text-gray-400">Contact Us</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} QuizMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}