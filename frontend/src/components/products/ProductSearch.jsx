import { FiSearch } from "react-icons/fi";
import useProducts from "../../hooks/useProducts";

const ProductSearch = () => {
  const { searchQuery, setSearchQuery } = useProducts();

  return (
    <div className="product-search">

      <FiSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

    </div>
  );
};

export default ProductSearch;