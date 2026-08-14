// ********* Product main actions here *********

import { useState } from "react";
import { Link } from "react-router-dom";
import { PackageOpen, Plus, SearchX } from "lucide-react";
import { LoadingSpinner } from "../LoadingSpinner/LoadingSpinner";
import { ProductCard } from "./ProductCard/ProductCard";
import { ProductControls } from "./ProductControls/ProductControls";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";

function Product() {
  const [searchTerm, setSearchTerm] = useState("");

  const { products, loading, lastProductRef } = useInfiniteScroll();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Product Controls Header */}
      <ProductControls searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {/* SCENARIO 1: NO PRODUCTS IN DATABASE */}
      {!loading && products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-900/10 bg-[#DCE4E7]/40 p-12 text-center backdrop-blur-xl min-h-[45vh]">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 shadow-sm">
            <PackageOpen className="h-8 w-8" />
          </div>
          
          <h3 className="mb-2 text-xl font-bold text-slate-900">
            No Products Available
          </h3>
          
          <p className="mb-6 max-w-md text-sm leading-relaxed text-slate-600">
            There are currently no products listed in the marketplace. Get started by adding your first product to the inventory.
          </p>

          <Link
            to="/add-product"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:from-blue-500 hover:to-indigo-500 hover:shadow-lg"
          >
            <Plus className="h-4 w-4" />
            Add New Product
          </Link>
        </div>
      ) : !loading && products.length > 0 && filteredProducts.length === 0 ? (
        /* SCENARIO 2: NO PRODUCTS MATCH SEARCH */
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-900/10 bg-white/60 p-12 text-center backdrop-blur-xl min-h-[40vh]">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 shadow-sm">
            <SearchX className="h-8 w-8" />
          </div>
          <h3 className="mb-2 text-lg font-bold text-slate-900">
            No matches found
          </h3>
          <p className="text-sm text-slate-500 mb-4">
            We couldn't find anything matching "{searchTerm}". Try adjusting your search query.
          </p>
          <button 
            onClick={() => setSearchTerm("")}
            className="rounded-xl border border-slate-900/15 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 transition-all"
          >
            Clear search
          </button>
        </div>
      ) : (
        /* SCENARIO 3: RENDER PRODUCTS GRID */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={`${product._id}-${index}`}
              product={product}
              ref={index === filteredProducts.length - 1 ? lastProductRef : undefined}
            />
          ))}
        </div>
      )}

      {/* Loading State Spinner */}
      {loading && (
        <div className="mt-8 flex justify-center">
          <LoadingSpinner />
        </div>
      )}

    </div>
  );
}

export default Product;