"use client"
import Link from 'next/link';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
          <Link href="/">
            <h1 className="text-2xl font-bold text-slate-800">HomeNest</h1>
          </Link>
        </motion.div>

        <nav className="hidden md:flex gap-6 text-sm text-slate-600">
          <Link href="/listings"><h1 className="hover:text-slate-800">Listings</h1></Link>
          <Link href="/agents"><h1 className="hover:text-slate-800">Agents</h1></Link>
          <Link href="/about"><h1 className="hover:text-slate-800">About</h1></Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden md:inline-block bg-sky-600 text-white px-4 py-2 rounded-md text-sm hover:bg-sky-700">Sign in</button>
          <button className="md:hidden p-2 rounded-md hover:bg-slate-100">
            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;