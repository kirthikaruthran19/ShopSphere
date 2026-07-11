import headphones from "../../assets/products/headphones.png";
import watch from "../../assets/products/watch.png";
import shoes from "../../assets/products/shoes.png";
import phone from "../../assets/products/phone.png";
import laptop from "../../assets/products/laptop.png";
import camera from "../../assets/products/camera.png";
import speaker from "../../assets/products/speaker.png";
import keyboard from "../../assets/products/keyboard.png";

const productData = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 3499,
    oldPrice: 4999,
    rating: 4.9,
    reviews: 125,
    discount: "30%",
    image: headphones,
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Accessories",
    price: 5999,
    oldPrice: 7499,
    rating: 4.8,
    reviews: 89,
    discount: "20%",
    image: watch,
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 2999,
    oldPrice: 3999,
    rating: 4.7,
    reviews: 145,
    discount: "25%",
    image: shoes,
  },
  {
    id: 4,
    name: "Smart Phone",
    category: "Electronics",
    price: 24999,
    oldPrice: 28999,
    rating: 4.9,
    reviews: 256,
    discount: "15%",
    image: phone,
  },
  {
    id: 5,
    name: "Gaming Laptop",
    category: "Laptops",
    price: 69999,
    oldPrice: 79999,
    rating: 4.8,
    reviews: 98,
    discount: "12%",
    image: laptop,
  },
  {
    id: 6,
    name: "DSLR Camera",
    category: "Electronics",
    price: 45999,
    oldPrice: 52999,
    rating: 4.9,
    reviews: 74,
    discount: "18%",
    image: camera,
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Accessories",
    price: 3999,
    oldPrice: 4999,
    rating: 4.7,
    reviews: 163,
    discount: "20%",
    image: speaker,
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 5499,
    oldPrice: 6999,
    rating: 4.8,
    reviews: 112,
    discount: "22%",
    image: keyboard,
  },
];

export default productData;