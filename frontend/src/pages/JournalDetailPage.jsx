import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { journalAPI } from '@/utils/api';

export default function JournalDetailPage() {
  const { id } = useParams();
  const [journal, setJournal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJournal();
  }, [id]);

  const fetchJournal = async () => {
    try {
      setLoading(true);
      const response = await journalAPI.getById(id);
      setJournal(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch journal:', err);
      setError('Journal not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin">
          <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
          </svg>
        </div>
      </div>
    );
  }

  if (error || !journal) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-red-600 text-lg mb-4">{error}</p>
        <Link to="/journals" className="text-blue-600 hover:text-blue-700 font-medium">
          ← Back to Journals
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/journals" className="text-blue-100 hover:text-white mb-4 inline-block">
            ← Back to Journals
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 break-words">
            {journal.title}
          </h1>
          <p className="text-blue-100 text-lg">ISSN: {journal.issn}</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 space-y-6 sm:space-y-8">
          {/* Basic Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-gray-200 pb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-1">ISSN</h3>
              <p className="text-lg sm:text-xl text-gray-900 break-all">{journal.issn}</p>
            </div>
            {journal.productId && (
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-1">Product ID</h3>
                <p className="text-lg sm:text-xl text-gray-900">{journal.productId}</p>
              </div>
            )}
          </div>

          {/* URL */}
          {journal.shortcutUrl && (
            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Access Online</h3>
              <a
                href={journal.shortcutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm sm:text-base"
              >
                Visit ScienceDirect →
              </a>
            </div>
          )}

          {/* Subject Collections */}
          {journal.subjectCollections && journal.subjectCollections.length > 0 && (
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                Subject Collections
              </h3>
              <div className="flex flex-wrap gap-2">
                {journal.subjectCollections.map((subject, idx) => (
                  <span key={idx} className="px-3 sm:px-4 py-2 bg-blue-100 text-blue-800 rounded-lg text-sm sm:text-base font-medium">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Secondary Levels */}
          {journal.secondaryLevels && journal.secondaryLevels.length > 0 && (
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                Secondary Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {journal.secondaryLevels.map((level, idx) => (
                  <span key={idx} className="px-3 sm:px-4 py-2 bg-green-100 text-green-800 rounded-lg text-sm sm:text-base font-medium">
                    {level}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="border-t border-gray-200 pt-6 text-xs sm:text-sm text-gray-600">
            <p>Created: {new Date(journal.createdAt).toLocaleDateString()}</p>
            <p>Last Updated: {new Date(journal.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
