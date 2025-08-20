"use client"
import Link from "next/link";

const Footer: React.FC = () => {
    return (
      <footer className="bg-white border-t mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-slate-600">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>© {new Date().getFullYear()} HomeNest. All rights reserved.</div>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-slate-800">Privacy</Link>
              <Link href="#" className="hover:text-slate-800">Terms</Link>
              <Link href="#" className="hover:text-slate-800">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;