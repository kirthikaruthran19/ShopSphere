import ProductGrid from "./ProductGrid";
import "./Product.css";
import useProducts from "../../hooks/useProducts";
import ProductSearch from "./ProductSearch";


const ProductSection = () => {
    const {
        categories,
        selectedCategory,
        setSelectedCategory,
    } = useProducts();

    return (
        <section className="product-section">
            <div className="product-header">
                <h2>Featured Products</h2>

                <p>
                    Discover our most popular and best-selling products carefully selected
                    for you.
                </p>
            </div>
            <ProductSearch />
            <div className="product-filters">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        className={`filter-btn ${selectedCategory === category.name ? "active" : ""
                            }`}
                        onClick={() => setSelectedCategory(category.name)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

            <ProductGrid />
        </section>
    );
};

export default ProductSection;