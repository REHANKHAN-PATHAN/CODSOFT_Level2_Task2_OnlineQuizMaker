import { NavLink, Outlet } from 'react-router-dom'
import { FiGrid, FiBook, FiPlusSquare, FiBarChart2, FiUser, FiLogOut, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const sidebarLinks = [
    { to: '/dashboard', icon: <FiGrid />, label: 'Dashboard', end: true },
    { to: '/dashboard/quizzes', icon: <FiBook />, label: 'My Quizzes' },
    { to: '/create-quiz', icon: <FiPlusSquare />, label: 'Create Quiz' },
    { to: '/dashboard/results', icon: <FiBarChart2 />, label: 'Results' },
    { to: '/profile', icon: <FiUser />, label: 'Profile' },
  ]

  if (user?.role === 'admin') {
    sidebarLinks.splice(4, 0, { to: '/admin', icon: <FiBarChart2 />, label: 'Admin' })
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      <aside className={`${collapsed ? 'w-20' : 'w-64'} bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex-1">
          <nav className="space-y-1">
            {sidebarLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  } ${collapsed ? 'justify-center' : ''}`
                }
              >
                <span className="text-xl">{link.icon}</span>
                {!collapsed && <span>{link.label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleLogout}
            className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors ${collapsed ? 'justify-center' : ''}`}
          >
            <FiLogOut className="text-xl" />
            {!collapsed && <span>Logout</span>}
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center justify-center w-full mt-2 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}