import { useState, useEffect } from 'react';
import JournalCard from './JournalCard';

export default function JournalsList({ journals, loading, onLoadMore }) {
  return (
    <div className="space-y-6">
      {loading && (
        <div className="flex justify-center py-12">
          <div className="animate-spin">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
            </svg>
          </div>
        </div>
      )}

      {!loading && journals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No journals found</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {journals.map(journal => (
          <JournalCard key={journal._id} journal={journal} />
        ))}
      </div>

      {journals.length > 0 && onLoadMore && (
        <div className="flex justify-center py-8">
          <button
            onClick={onLoadMore}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
