import { FiArrowRight } from "react-icons/fi";

const CategoryCard = ({ image, title, products }) => {
  return (
    <div className="category-card">

      <div className="category-top-line"></div>

      <div className="category-image">
        <img src={image} alt={title} />
      </div>

      <h3>{title}</h3>

      <p>{products}</p>

      <button className="category-button">
        <span>Browse Category</span>
        <FiArrowRight />
      </button>

    </div>
  );
};

export default CategoryCard;