import { Link } from 'react-router-dom';

export default function JournalCard({ journal }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-4 sm:p-6 flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 line-clamp-2 hover:text-blue-600 transition">
          <Link to={`/journals/${journal._id}`}>
            {journal.title}
          </Link>
        </h3>
        <p className="text-sm text-gray-600 mt-1">ISSN: {journal.issn}</p>
      </div>

      {/* Subjects */}
      {journal.subjectCollections && journal.subjectCollections.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-gray-600 font-semibold mb-2">Subjects</p>
          <div className="flex flex-wrap gap-2">
            {journal.subjectCollections.slice(0, 2).map((subject, idx) => (
              <span key={idx} className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                {subject}
              </span>
            ))}
            {journal.subjectCollections.length > 2 && (
              <span className="inline-block px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                +{journal.subjectCollections.length - 2} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Levels */}
      {journal.secondaryLevels && journal.secondaryLevels.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-600 font-semibold mb-2">Categories</p>
          <div className="flex flex-wrap gap-2">
            {journal.secondaryLevels.slice(0, 2).map((level, idx) => (
              <span key={idx} className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                {level}
              </span>
            ))}
            {journal.secondaryLevels.length > 2 && (
              <span className="inline-block px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                +{journal.secondaryLevels.length - 2} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Product ID */}
      {journal.productId && (
        <p className="text-xs text-gray-500 mb-4">Product ID: {journal.productId}</p>
      )}

      {/* Actions */}
      <div className="mt-auto pt-4 border-t border-gray-200">
        <Link
          to={`/journals/${journal._id}`}
          className="inline-block w-full text-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
