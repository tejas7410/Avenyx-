// ********* Product Controls (Add, Search actions) here *********

import { Search, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductControlsProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const ProductControls = ({ searchTerm, onSearchChange }: ProductControlsProps) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 rounded-2xl border border-slate-900/10 bg-white/60 p-4 shadow-sm backdrop-blur-xl">
      
      {/* Search Input Bar */}
      <div className="relative w-full sm:w-96">
        <input
          type="text"
          placeholder="Search products by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-xl border border-slate-900/15 bg-white/80 py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all duration-200"
        />
        <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400 transition-colors duration-200" />
      </div>

      {/* Action Button */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        <Link to="/add-product" className="w-full sm:w-auto">
          <button className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-200 hover:from-blue-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-blue-500/30">
            <Plus className="h-4.5 w-4.5" />
            Add Product
          </button>
        </Link>
      </div>

    </div>
  );
};