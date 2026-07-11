import CategoryGrid from "./CategoryGrid";
import "./Category.css";

const CategorySection = () => {
  return (
    <section className="category-section">
      <div className="category-header">
        <h2>Shop by Categories</h2>

        <p>
          Discover thousands of premium products across all your favorite
          categories.
        </p>
      </div>

      <CategoryGrid />
    </section>
  );
};

export default CategorySection;