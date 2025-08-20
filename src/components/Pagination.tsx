import React from 'react';

type Props = {
  page: number;
  totalPages: number;
  setPage: (n: number) => void;
};

const Pagination: React.FC<Props> = ({ page, totalPages, setPage }) => {
  const prev = () => setPage(Math.max(1, page - 1));
  const next = () => setPage(Math.min(totalPages, page + 1));

  return (
    <div className="flex items-center justify-between mt-6">
      <div className="text-sm text-slate-600">
        Page {page} of {totalPages}
      </div>

      <div className="flex gap-2">
        <button onClick={prev} disabled={page === 1} className="px-3 py-1 rounded-md bg-white border text-sm disabled:opacity-50">
          Prev
        </button>
        <button onClick={next} disabled={page === totalPages} className="px-3 py-1 rounded-md bg-sky-600 text-white disabled:opacity-50">
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;