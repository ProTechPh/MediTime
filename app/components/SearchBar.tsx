"use client";

import { SortOption } from '../page';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
}

const SearchBar = ({ searchTerm, setSearchTerm, sortOption, onSortChange }: SearchBarProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
      <div className="flex flex-col md:flex-row">
        <div className="flex-grow relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search medications by name, category, dosage..."
            className="w-full pl-12 pr-4 py-4 outline-none border-b md:border-b-0 md:border-r border-gray-100 focus:ring-2 focus:ring-inset focus:ring-primary/20"
          />
        </div>
        
        <div className="md:w-1/3 flex items-center px-4 py-3 md:py-0 bg-gray-50 md:bg-white">
          <div className="text-sm text-gray-500 mr-3 whitespace-nowrap">Sort By:</div>
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="flex-grow bg-transparent border-0 outline-none focus:ring-0 text-text-primary font-medium"
          >
            <option value="name">Name</option>
            <option value="time">Time</option>
            <option value="category">Category</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchBar; 