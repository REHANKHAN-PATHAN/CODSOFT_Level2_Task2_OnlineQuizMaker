import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import QuizCard from '../components/common/QuizCard'
import { QuizCardSkeleton } from '../components/common/Skeleton'
import EmptyState from '../components/common/EmptyState'
import Pagination from '../components/common/Pagination'
import { FiSearch, FiFilter } from 'react-icons/fi'
import { categories, difficulties } from '../utils/helpers'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export default function QuizListing() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 })

  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || '')
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest')
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1)

  const fetchQuizzes = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (category) params.append('category', category)
      if (difficulty) params.append('difficulty', difficulty)
      params.append('sort', sort)
      params.append('page', page)
      params.append('limit', '12')

      const { data } = await axios.get(`${API_URL}/quizzes?${params.toString()}`)
      if (data.success) {
        setQuizzes(data.data.quizzes)
        setPagination(data.data.pagination)
      }
    } catch {
      setQuizzes([])
    } finally {
      setLoading(false)
    }
  }, [search, category, difficulty, sort, page])

  useEffect(() => {
    fetchQuizzes()
  }, [fetchQuizzes])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    setSearchParams(prev => { prev.set('search', search); return prev })
  }

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value)
    setPage(1)
  }

  return (
    <div className="page-container py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Explore Quizzes</h1>
          <p className="text-gray-500 dark:text-gray-400">Discover and take quizzes on various topics</p>
        </div>

        {/* Filters */}
        <div className="card p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <form onSubmit={handleSearch} className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field !pl-12"
                placeholder="Search quizzes..."
              />
            </form>
            <div className="flex flex-wrap gap-3">
              <select value={category} onChange={handleFilterChange(setCategory)} className="input-field !w-auto">
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select value={difficulty} onChange={handleFilterChange(setDifficulty)} className="input-field !w-auto">
                <option value="">All Difficulties</option>
                {difficulties.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select value={sort} onChange={handleFilterChange(setSort)} className="input-field !w-auto">
                <option value="newest">Newest</option>
                <option value="popular">Popular</option>
                <option value="attempts">Most Attempts</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <QuizCardSkeleton key={i} />
            ))}
          </div>
        ) : quizzes.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No quizzes found"
            description="Try adjusting your search or filters"
          />
        ) : (
          <>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Showing {quizzes.length} of {pagination.total} quizzes
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {quizzes.map((quiz) => (
                <QuizCard key={quiz._id} quiz={quiz} />
              ))}
            </div>
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.pages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  )
}
