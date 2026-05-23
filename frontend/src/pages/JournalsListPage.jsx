import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import JournalsList from '@/components/JournalsList';
import { journalAPI } from '@/utils/api';

export default function JournalsListPage() {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState(null);
  const [filterType, setFilterType] = useState('subject'); // 'subject' or 'level'

  useEffect(() => {
    fetchJournals();
  }, [page, filter]);

  const fetchJournals = async () => {
    try {
      setLoading(true);
      let response;

      if (filter) {
        if (filterType === 'subject') {
          response = await journalAPI.getBySubject(filter, page, 20);
        } else {
          response = await journalAPI.getByLevel(filter, page, 20);
        }
      } else {
        response = await journalAPI.getAll(page, 20);
      }

      setJournals(response.data.data);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      console.error('Failed to fetch journals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    // TODO: Implement search functionality
    console.log('Search for:', query);
  };

  const handleLoadMore = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6">Journals</h1>
          <div className="max-w-2xl">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 sticky top-20">
              <h3 className="font-bold text-lg mb-4">Filters</h3>

              {/* Filter Type */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Filter By
                </label>
                <select
                  value={filterType}
                  onChange={(e) => {
                    setFilterType(e.target.value);
                    setFilter(null);
                    setPage(1);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="subject">Subject Collection</option>
                  <option value="level">Secondary Level</option>
                </select>
              </div>

              {/* Clear Filters */}
              {filter && (
                <button
                  onClick={() => {
                    setFilter(null);
                    setPage(1);
                  }}
                  className="w-full px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <div className="mb-4">
              <p className="text-gray-600">
                Showing page {page} of {totalPages}
              </p>
            </div>

            <JournalsList
              journals={journals}
              loading={loading}
              onLoadMore={page < totalPages ? handleLoadMore : null}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 sm:mt-12 flex justify-center items-center space-x-4">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  Previous
                </button>
                <span className="text-gray-700 font-medium">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  Next
                </button>
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
