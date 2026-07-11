import CategoryCard from "./CategoryCard";
import categoryData from "./CategoryData";

const CategoryGrid = () => {
  return (
    <div className="category-grid">
      {categoryData.map((category) => (
        <CategoryCard
          key={category.id}
          image={category.image}
          title={category.title}
          products={category.products}
        />
      ))}
    </div>
  );
};

export default CategoryGrid;