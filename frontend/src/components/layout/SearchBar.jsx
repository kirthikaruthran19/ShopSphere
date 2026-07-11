import { FiSearch } from "react-icons/fi";

function SearchBar() {
  return (
    <div className="hidden xl:flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
      <FiSearch className="text-slate-400" />

      <input
        type="text"
        placeholder="Search products..."
        className="ml-3 w-60 border-none bg-transparent outline-none"
      />
    </div>
  );
}

export default SearchBar;