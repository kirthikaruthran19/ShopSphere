import ProductCard from "./ProductCard";
import QuickViewModal from "../ui/Modal/QuickViewModal";
import useProducts from "../../hooks/useProducts";

const ProductGrid = () => {
  const { filteredProducts } = useProducts();

  return (
    <>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      {/* Quick View Modal */}
      <QuickViewModal />
    </>
  );
};

export default ProductGrid;