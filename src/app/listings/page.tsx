"use client"
import { useMemo, useState } from 'react';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ListingCard from '@/components/ListingCard';
import FilterBar from '@/components/FilterBar';
import Pagination from '@/components/Pagination';
import { motion } from 'framer-motion';
import Link from 'next/link';

/**
 * Sample listings. Replace with your API or getStaticProps/getServerSideProps data.
 * Ensure images exist in /public or use external URLs.
 */
const sampleListings = [
  { id: '1', title: 'Modern family home', price: 850000, priceLabel: '$850,000', beds: 4, baths: 3, sqft: 2800, image: '/listing1.png', location: 'Palo Alto, CA', type: 'Buy' },
  { id: '2', title: 'Cozy bungalow', price: 420000, priceLabel: '$420,000', beds: 2, baths: 1, sqft: 980, image: '/listing2.png', location: 'Portland, OR', type: 'Buy' },
  { id: '3', title: 'Luxury condo downtown', price: 1200000, priceLabel: '$1,200,000', beds: 3, baths: 2, sqft: 1600, image: '/listing3.png', location: 'New York, NY', type: 'Buy' },
  { id: '4', title: 'Spacious ranch', price: 675000, priceLabel: '$675,000', beds: 3, baths: 2, sqft: 2200, image: '/listing4.png', location: 'Austin, TX', type: 'Buy' },
  { id: '5', title: 'Urban studio', price: 1800, priceLabel: '$1,800/mo', beds: 0, baths: 1, sqft: 420, image: '/listing5.png', location: 'San Francisco, CA', type: 'Rent' },
  { id: '6', title: 'Suburban townhouse', price: 350000, priceLabel: '$350,000', beds: 3, baths: 2, sqft: 1500, image: '/listing6.png', location: 'Seattle, WA', type: 'Buy' },
  { id: '7', title: 'Beachfront villa', price: 2500000, priceLabel: '$2,500,000', beds: 5, baths: 4, sqft: 4200, image: '/listing7.png', location: 'Malibu, CA', type: 'Buy' },
  { id: '8', title: 'Compact apartment', price: 2200, priceLabel: '$2,200/mo', beds: 1, baths: 1, sqft: 650, image: '/hero-house.png', location: 'Chicago, IL', type: 'Rent' }
];

const ListingsPage = () => {
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const perPage = 6;

  // Filter + sort
  const filtered = useMemo(() => {
    let items = sampleListings.slice();

    if (q.trim()) {
      const s = q.toLowerCase();
      items = items.filter((it) => it.title.toLowerCase().includes(s) || it.location.toLowerCase().includes(s));
    }

    if (type) {
      items = items.filter((it) => it.type === type);
    }

    const min = parseInt(minPrice.replace(/\D/g, '')) || 0;
    const max = parseInt(maxPrice.replace(/\D/g, '')) || Infinity;

    items = items.filter((it) => {
      // for Rent items: sample uses price as monthly; the min/max are treated the same for demo
      return it.price >= min && it.price <= max;
    });

    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
    else if (sort === 'sqft-desc') items.sort((a, b) => b.sqft - a.sqft);
    else if (sort === 'newest') items = items.reverse(); // demo "newest" heuristic

    return items;
  }, [q, type, minPrice, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageIndex = Math.min(Math.max(1, page), totalPages);
  const visible = filtered.slice((pageIndex - 1) * perPage, pageIndex * perPage);

  // show message when no results
  return (
    <>
      <Head>
        <title>Listings — HomeNest</title>
        <meta name="description" content="Browse real estate listings" />
      </Head>

      <Header />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Listings</h1>
          <div className="text-sm text-slate-600">{filtered.length} results</div>
        </div>

        <FilterBar q={q} setQ={setQ} type={type} setType={setType} minPrice={minPrice} setMinPrice={setMinPrice} maxPrice={maxPrice} setMaxPrice={setMaxPrice} />

        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-slate-600">Refine results</div>

          <div className="flex items-center gap-3">
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-slate-200 rounded-md px-3 py-2 text-sm">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="sqft-desc">Size: Large to Small</option>
            </select>

            <Link href="/listings/create">
              <h1 className="hidden md:inline-block bg-sky-600 text-white px-4 py-2 rounded-md text-sm hover:bg-sky-700">Create Listing</h1>
            </Link>
          </div>
        </div>

        <section className="mt-6">
          {visible.length === 0 ? (
            <div className="bg-white p-8 rounded-md shadow-sm text-center text-slate-600">
              No listings match your filters. Try adjusting search or clearing filters.
            </div>
          ) : (
            <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.06 } } }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((l, idx) => (
                <motion.div key={l.id} variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
                  <ListingCard listing={{ id: l.id, title: l.title, price: l.priceLabel, beds: l.beds, baths: l.baths, sqft: l.sqft, image: l.image, location: l.location }} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <Pagination page={pageIndex} totalPages={totalPages} setPage={setPage} />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ListingsPage;