export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}m ${secs}s`
}

export const getDifficultyColor = (difficulty) => {
  const colors = {
    Easy: 'text-green-500 bg-green-100 dark:bg-green-900/30',
    Medium: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30',
    Hard: 'text-red-500 bg-red-100 dark:bg-red-900/30',
  }
  return colors[difficulty] || 'text-gray-500 bg-gray-100'
}

export const getCategoryIcon = (category) => {
  const icons = {
    Science: '🔬',
    Mathematics: '📐',
    History: '📜',
    Geography: '🌍',
    Technology: '💻',
    Literature: '📚',
    Sports: '⚽',
    Entertainment: '🎬',
    'General Knowledge': '🧠',
    Other: '❓',
  }
  return icons[category] || '❓'
}

export const truncate = (str, length = 100) => {
  if (str && str.length > length) {
    return str.substring(0, length) + '...'
  }
  return str
}

export const shuffleArray = (array) => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export const categories = [
  'Science',
  'Mathematics',
  'History',
  'Geography',
  'Technology',
  'Literature',
  'Sports',
  'Entertainment',
  'General Knowledge',
  'Other',
]

export const difficulties = ['Easy', 'Medium', 'Hard']
