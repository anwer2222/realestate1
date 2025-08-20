"use client"
import type { NextPage } from 'next';
import Head from 'next/head';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ListingCard from '@/components/ListingCard';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import Link from 'next/link';

const sampleListings = [
  {
    id: '1',
    title: 'Modern family home',
    price: '$850,000',
    beds: 4,
    baths: 3,
    sqft: 2800,
    image: '/listing1.png',
    location: 'Palo Alto, CA'
  },
  {
    id: '2',
    title: 'Cozy bungalow',
    price: '$420,000',
    beds: 2,
    baths: 1,
    sqft: 980,
    image: '/listing2.png',
    location: 'Portland, OR'
  },
  {
    id: '3',
    title: 'Luxury condo downtown',
    price: '$1,200,000',
    beds: 3,
    baths: 2,
    sqft: 1600,
    image: '/listing3.png',
    location: 'New York, NY'
  },
  {
    id: '4',
    title: 'Spacious ranch',
    price: '$675,000',
    beds: 3,
    baths: 2,
    sqft: 2200,
    image: '/listing4.png',
    location: 'Austin, TX'
  }
];

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>HomeNest — Find your dream home</title>
        <meta name="description" content="Real estate listings and agents" />
      </Head>

      <Header />
      <main>
        <Hero />

        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Featured listings</h2>
            <Link href="/listings" className="text-sm text-sky-600 hover:underline">View all</Link>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sampleListings.map((l, idx) => (
              <motion.div key={l.id} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} transition={{ delay: idx * 0.08 }}>
                <ListingCard listing={l} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;