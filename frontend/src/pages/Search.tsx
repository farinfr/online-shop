import React from 'react';
import { useSearchParams } from 'react-router-dom';
import Products from './Products';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Search Results for "{query}"
        </h1>
      </div>
      <Products />
    </div>
  );
};

export default Search;
