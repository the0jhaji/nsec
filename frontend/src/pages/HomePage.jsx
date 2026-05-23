import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import JournalsList from '@/components/JournalsList';
import { journalAPI } from '@/utils/api';

export default function HomePage() {
  const [stats, setStats] = useState(null);
  const [recentJournals, setRecentJournals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, journalsRes] = await Promise.all([
        journalAPI.getStats(),
        journalAPI.getAll(1, 6)
      ]);
      setStats(statsRes.data.data);
      setRecentJournals(journalsRes.data.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Elsevier Journals Database
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-blue-100">
              Discover and explore scientific publications
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <SearchBar
              onSearch={(query) => {
                // TODO: Navigate to search results
              }}
              placeholder="Search journals by title, ISSN, or product ID..."
            />
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      {stats && (
        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stats.total}
                </div>
                <p className="text-gray-600 text-sm sm:text-base">Total Journals</p>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-600 mb-2">
                  {stats.bySubject?.length || 0}
                </div>
                <p className="text-gray-600 text-sm sm:text-base">Subject Collections</p>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-600 mb-2">
                  {stats.byLevel?.length || 0}
                </div>
                <p className="text-gray-600 text-sm sm:text-base">Categories</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recent Journals Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Featured Journals
            </h2>
            <p className="text-gray-600">Explore our collection of scientific publications</p>
          </div>

          <JournalsList journals={recentJournals} loading={loading} />

          <div className="mt-8 sm:mt-12 text-center">
            <a
              href="/journals"
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm sm:text-base"
            >
              View All Journals →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
