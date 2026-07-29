import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const AuthContext = createContext()

const API_URL = import.meta.env.VITE_API_URL || '/api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('quizmaker-token')
    if (!token) {
      setLoading(false)
      return
    }
    try {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      const { data } = await axios.get(`${API_URL}/auth/profile`)
      if (data.success) {
        setUser(data.data)
      } else {
        localStorage.removeItem('quizmaker-token')
        delete axios.defaults.headers.common['Authorization']
      }
    } catch {
      localStorage.removeItem('quizmaker-token')
      delete axios.defaults.headers.common['Authorization']
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUser()
  }, [loadUser])

  const login = async (email, password) => {
    const { data } = await axios.post(`${API_URL}/auth/login`, { email, password })
    if (data.success) {
      localStorage.setItem('quizmaker-token', data.data.token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.data.token}`
      setUser(data.data.user)
      toast.success('Welcome back!')
      return true
    }
    return false
  }

  const register = async (name, email, password) => {
    const { data } = await axios.post(`${API_URL}/auth/register`, { name, email, password })
    if (data.success) {
      localStorage.setItem('quizmaker-token', data.data.token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.data.token}`
      setUser(data.data.user)
      toast.success('Account created successfully!')
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem('quizmaker-token')
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
    toast.success('Logged out successfully')
  }

  const updateProfile = async (updates) => {
    const { data } = await axios.put(`${API_URL}/auth/profile`, updates)
    if (data.success) {
      setUser(data.data)
      toast.success('Profile updated!')
      return true
    }
    return false
  }

  const changePassword = async (currentPassword, newPassword) => {
    const { data } = await axios.put(`${API_URL}/auth/change-password`, { currentPassword, newPassword })
    if (data.success) {
      toast.success('Password changed!')
      return true
    }
    return false
  }

  const deleteAccount = async () => {
    const { data } = await axios.delete(`${API_URL}/auth/account`)
    if (data.success) {
      logout()
      toast.success('Account deleted')
      return true
    }
    return false
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      updateProfile,
      changePassword,
      deleteAccount,
      setUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
