import { Link } from 'react-router-dom'

export default function EmptyState({ icon = '📭', title, description, actionText, actionTo }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <span className="text-6xl mb-4">{icon}</span>
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">{title}</h3>
      {description && (
        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md">{description}</p>
      )}
      {actionText && actionTo && (
        <Link to={actionTo} className="btn-primary">
          {actionText}
        </Link>
      )}
    </div>
  )
}
