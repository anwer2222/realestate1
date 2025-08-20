"use client"
import { useState } from 'react';
import { motion } from 'framer-motion';

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('Buy');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement navigation to search results or API call
    alert(`Search: ${type} - ${query}`);
  };

  return (
    <motion.form onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-3">
      <div className="flex items-center bg-white shadow-sm rounded-lg px-3 py-2 flex-1">
        <select value={type} onChange={(e) => setType(e.target.value)} className="bg-transparent outline-none text-sm">
          <option>Buy</option>
          <option>Rent</option>
          <option>Sold</option>
        </select>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 ml-3 outline-none text-sm"
          placeholder="Search by city, neighborhood, or ZIP"
        />
        <button type="submit" className="ml-3 bg-sky-600 text-white px-4 py-2 rounded-md text-sm hover:bg-sky-700">
          Search
        </button>
      </div>
    </motion.form>
  );
};

export default SearchBar;