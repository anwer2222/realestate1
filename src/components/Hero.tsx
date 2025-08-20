"use client"
import { motion } from 'framer-motion';
import SearchBar from './SearchBar';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-sky-50 to-white">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <motion.h1 initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Find your dream home with ease
          </motion.h1>
          <motion.p initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.15, duration: 0.6 }} className="mt-4 text-slate-600 max-w-xl">
            Search from verified listings, tour with top-rated agents, and close quickly. Explore featured properties near you.
          </motion.p>

          <div className="mt-8">
            <SearchBar />
          </div>

          <div className="mt-6 flex gap-6 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <span className="inline-block bg-white p-2 rounded-lg shadow-sm">
                <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 7l6 6-6 6V7z" />
                </svg>
              </span>
              <div>
                <div className="font-semibold text-slate-800">Verified Agents</div>
                <div className="text-xs">Top local professionals</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-block bg-white p-2 rounded-lg shadow-sm">
                <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 6h10M7 14h6" />
                </svg>
              </span>
              <div>
                <div className="font-semibold text-slate-800">Fast Closings</div>
                <div className="text-xs">Streamlined process</div>
              </div>
            </div>
          </div>
        </div>

        <motion.div className="flex-1 w-full" initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
          <div className="rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-white to-slate-50">
            <img src="/hero-house.png" alt="Hero house" className="w-full h-64 md:h-80 object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;