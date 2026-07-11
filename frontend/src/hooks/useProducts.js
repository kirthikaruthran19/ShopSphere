import { useProductContext } from "../context/ProductContext";

const useProducts = () => {
  return useProductContext();
};

export default useProducts;