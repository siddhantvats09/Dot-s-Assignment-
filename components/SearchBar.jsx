"use client";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="flex items-center justify-between bg-white rounded-2xl px-3 py-2">
 
      <div className="flex items-center flex-1 min-w-0">
        <FaSearch className="text-gray-400 mr-2 flex-shrink-0" />
        <input
          type="text"
          placeholder="Searching is easier"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full text-sm sm:text-[15px] outline-none text-gray-800 placeholder-gray-400"
        />
      </div>

    
      {query ? (
        <button
          onClick={() => setQuery("")}
          className="ml-2 text-xs sm:text-sm text-gray-800 underline cursor-pointer hover:underline flex-shrink-0"
        >
          Clear
        </button>
      ) : (
        <div className="ml-2 flex items-center space-x-2 flex-shrink-0">
          <div className="w-6 h-6 flex items-center justify-center border border-gray-300 rounded-md text-xs text-gray-600 font-medium">
            S
          </div>
          <span className="text-xs sm:text-sm text-gray-500">quick access</span>
        </div>
      )}
    </div>
  );
}
