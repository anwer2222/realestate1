"use client"
import { GetStaticPaths, NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AgentCard from '@/components/AgentCard';
import sampleListings from '@/data'; // we'll create this next

type Listing = {
  id: string;
  title: string;
  priceLabel: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  images?: string[];
  location: string;
  description?: string;
  features?: string[];
  agent: { name: string; avatar?: string; phone?: string; email?: string };
};

type Props = {
  listing?: Listing | null;
};

const ListingDetail: NextPage<Props> = () => {
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const listing=sampleListings[0];

  if (!listing) {
    return (
      <>
        <Head><title>Listing not found — HomeNest</title></Head>
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl font-bold">Listing not found</h1>
          <p className="mt-4 text-slate-600">This listing may have been removed.</p>
        </main>
        <Footer />
      </>
    );
  }

  const images = listing.images && listing.images.length ? listing.images : [listing.image];

  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with API integration for contacting agent
    console.log('Contacting agent:', { message });
    setSent(true);
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <>
      <Head>
        <title>{listing.title} — HomeNest</title>
        <meta name="description" content={listing.description || `${listing.title} in ${listing.location}`} />
      </Head>

      <Header />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Gallery + basic info */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-lg overflow-hidden shadow">
              <div className="w-full h-[420px] relative bg-slate-100">
                <Image src={images[selected]} layout="fill" objectFit="cover" alt={listing.title} />
              </div>

              <div className="p-3 flex gap-3 overflow-x-auto bg-white">
                {images.map((src, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelected(idx)}
                    className={`flex-shrink-0 w-28 h-20 rounded-md overflow-hidden border ${selected === idx ? 'border-sky-600 ring-2 ring-sky-100' : 'border-slate-200'}`}
                  >
                    <Image src={src} width={112} height={80} objectFit="cover" alt={`thumb-${idx}`} />
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06 }} className="mt-6 bg-white p-6 rounded-lg shadow">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800">{listing.title}</h1>
                  <p className="text-slate-600 mt-1">{listing.location}</p>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-extrabold text-sky-600">{listing.priceLabel}</div>
                  <div className="text-sm text-slate-500">{listing.beds} bd • {listing.baths} ba • {listing.sqft} sqft</div>
                </div>
              </div>

              <div className="mt-6 text-slate-700 leading-relaxed">
                <p>{listing.description || 'Beautiful property with modern finishes, updated kitchen, and a bright open floor plan. Close to parks, transit, and shopping.'}</p>
              </div>

              {listing.features && listing.features.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-slate-800 mb-2">Features</h3>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-slate-600">
                    {listing.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar: Agent + Contact + Map placeholder */}
          <aside className="space-y-4">
            <AgentCard agent={listing.agent} />

            <motion.form onSubmit={submitContact} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold text-slate-800">Contact agent</h4>
              <p className="text-sm text-slate-600 mt-1">Ask a question or request a showing.</p>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Write your message..."
                className="mt-3 w-full border border-slate-200 rounded-md p-3 text-sm h-24 resize-none"
              />

              <button type="submit" className="mt-3 w-full bg-sky-600 text-white py-2 rounded-md hover:bg-sky-700">
                {sent ? 'Message sent' : 'Send message'}
              </button>
            </motion.form>

            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold text-slate-800 mb-2">Location</h4>
              <div className="w-full h-40 bg-slate-100 rounded-md flex items-center justify-center text-slate-500">Map placeholder</div>
              <p className="text-xs text-slate-500 mt-2">Replace with Google Maps or Mapbox integration.</p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ListingDetail;
