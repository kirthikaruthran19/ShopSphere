import { FiHeart, FiStar } from "react-icons/fi";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹3,499",
    image: "https://placehold.co/250x250?text=Headphones",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹5,999",
    image: "https://placehold.co/250x250?text=Watch",
  },
  {
    id: 3,
    name: "Running Shoes",
    price: "₹2,999",
    image: "https://placehold.co/250x250?text=Shoes",
  },
];

const FloatingCards = () => {
  return (
    <div className="floating-cards">
      {products.map((product) => (
        <div className="floating-card" key={product.id}>
          <button className="floating-card-wishlist">
            <FiHeart />
          </button>

          <img
            src={product.image}
            alt={product.name}
            className="floating-card-image"
          />

          <div className="floating-card-rating">
            <FiStar />
            <span>4.9</span>
          </div>

          <h3>{product.name}</h3>

          <p>{product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default FloatingCards;