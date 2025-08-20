"use client"
import { motion } from 'framer-motion';

type Listing = {
  id: string;
  title: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  location: string;
};

const ListingCard: React.FC<{ listing: Listing }> = ({ listing }) => {
  return (
    <motion.article whileHover={{ y: -6 }} className="bg-white rounded-lg overflow-hidden shadow-md">
      <div className="relative">
        <img src={listing.image} alt={listing.title} className="w-full h-48 object-cover" />
        <div className="absolute top-3 right-3 bg-white/80 text-xs px-2 py-1 rounded-md">{listing.price}</div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-slate-800">{listing.title}</h3>
        <p className="text-xs text-slate-500 mt-1">{listing.location}</p>

        <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
          <div>{listing.beds} bd • {listing.baths} ba</div>
          <div>{listing.sqft} sqft</div>
        </div>

        <div className="mt-4">
          <button className="w-full text-sm bg-sky-600 text-white py-2 rounded-md hover:bg-sky-700">View details</button>
        </div>
      </div>
    </motion.article>
  );
};

export default ListingCard;