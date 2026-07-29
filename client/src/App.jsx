import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import DashboardLayout from './components/layout/DashboardLayout'
import ProtectedRoute from './components/common/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import MyQuizzes from './pages/MyQuizzes'
import CreateQuiz from './pages/CreateQuiz'
import QuizListing from './pages/QuizListing'
import QuizTaking from './pages/QuizTaking'
import QuizResult from './pages/QuizResult'
import Profile from './pages/Profile'
import Results from './pages/Results'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Routes>
        {/* Public routes with Navbar + Footer */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <main className="flex-1"><Home /></main>
              <Footer />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <main className="flex-1"><Login /></main>
            </>
          }
        />
        <Route
          path="/register"
          element={
            <>
              <Navbar />
              <main className="flex-1"><Register /></main>
            </>
          }
        />
        <Route
          path="/quizzes"
          element={
            <>
              <Navbar />
              <main className="flex-1"><QuizListing /></main>
            </>
          }
        />

        {/* Quiz Taking - full screen, no navbar/footer */}
        <Route
          path="/quiz/:id"
          element={
            <ProtectedRoute>
              <QuizTaking />
            </ProtectedRoute>
          }
        />

        {/* Quiz Result - full screen */}
        <Route
          path="/result/:id"
          element={
            <ProtectedRoute>
              <QuizResult />
            </ProtectedRoute>
          }
        />

        {/* Profile - with navbar */}
        <Route
          path="/profile"
          element={
            <>
              <Navbar />
              <main className="flex-1">
                <ProtectedRoute>
                  <div className="page-container py-8">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                      <Profile />
                    </div>
                  </div>
                </ProtectedRoute>
              </main>
            </>
          }
        />

        {/* Dashboard routes with sidebar */}
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            </>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="quizzes" element={<MyQuizzes />} />
          <Route path="results" element={<Results />} />
        </Route>

        {/* Create/Edit Quiz - with navbar */}
        <Route
          path="/create-quiz"
          element={
            <>
              <Navbar />
              <main className="flex-1">
                <ProtectedRoute>
                  <div className="page-container py-8">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                      <CreateQuiz />
                    </div>
                  </div>
                </ProtectedRoute>
              </main>
            </>
          }
        />
        <Route
          path="/edit-quiz/:id"
          element={
            <>
              <Navbar />
              <main className="flex-1">
                <ProtectedRoute>
                  <div className="page-container py-8">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                      <CreateQuiz />
                    </div>
                  </div>
                </ProtectedRoute>
              </main>
            </>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <>
              <Navbar />
              <ProtectedRoute adminOnly>
                <div className="page-container py-8">
                  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Admin />
                  </div>
                </div>
              </ProtectedRoute>
            </>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <>
              <Navbar />
              <main className="flex-1"><NotFound /></main>
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  )
}
