import React from 'react';

type Props = {
  q: string;
  setQ: (v: string) => void;
  type: string;
  setType: (v: string) => void;
  minPrice: string;
  setMinPrice: (v: string) => void;
  maxPrice: string;
  setMaxPrice: (v: string) => void;
};

const FilterBar: React.FC<Props> = ({ q, setQ, type, setType, minPrice, setMinPrice, maxPrice, setMaxPrice }) => {
  return (
    <div className="bg-white p-4 rounded-md shadow-sm flex flex-col md:flex-row gap-3 md:items-center">
      <div className="flex-1 flex gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search city, neighborhood, or title"
          className="flex-1 border border-slate-200 rounded-md px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500"
        />

        <select value={type} onChange={(e) => setType(e.target.value)} className="border border-slate-200 rounded-md px-3 py-2 text-sm">
          <option value="">Any</option>
          <option>Buy</option>
          <option>Rent</option>
        </select>
      </div>

      <div className="flex gap-2 items-center">
        <input
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Min price"
          className="w-28 border border-slate-200 rounded-md px-3 py-2 text-sm"
        />
        <input
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max price"
          className="w-28 border border-slate-200 rounded-md px-3 py-2 text-sm"
        />
      </div>
    </div>
  );
};

export default FilterBar;