import React from 'react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search products..."
      className="w-full px-4 py-2 mb-6 border rounded shadow-sm focus:outline-none focus:ring focus:border-blue-500"
    />
  );
};

export default SearchBar;
