import API from "./axios";

// ======================================
// Product APIs
// ======================================

// Get all products
export const getProducts = async () => {
  const response = await API.get("products/products/");
  return response.data;
};

// Get single product
export const getProduct = async (id) => {
  const response = await API.get(`products/products/${id}/`);
  return response.data;
};

// Get all categories
export const getCategories = async () => {
  const response = await API.get("products/categories/");
  return response.data;
};

// ======================================
// Wishlist APIs
// ======================================

// Get Wishlist
export const getWishlist = async () => {
  const response = await API.get("products/wishlist/");
  return response.data;
};

// Add Product to Wishlist
export const addWishlist = async (productId) => {
  const response = await API.post("products/wishlist/", {
    product: productId,
  });

  return response.data;
};

// Remove Product from Wishlist
export const removeWishlist = async (wishlistId) => {
  const response = await API.delete(
    `products/wishlist/${wishlistId}/`
  );

  return response.data;
};

// ======================================
// Cart APIs
// ======================================

// Get Cart
export const getCart = async () => {
  const response = await API.get("products/cart/");
  return response.data;
};

// Add To Cart
export const addCart = async (productId, quantity = 1) => {
  const response = await API.post(
    "products/cart/add/",
    {
      product: productId,
      quantity,
    }
  );

  return response.data;
};

// Update Cart Quantity
export const updateCart = async (itemId, quantity) => {
  const response = await API.patch(
    "products/cart/update_quantity/",
    {
      item_id: itemId,
      quantity,
    }
  );

  return response.data;
};

// Remove Cart Item
export const removeCart = async (itemId) => {
  const response = await API.delete(
    "products/cart/remove/",
    {
      data: {
        item_id: itemId,
      },
    }
  );

  return response.data;
};

// Clear Cart
export const clearCartApi = async () => {
  const response = await API.delete(
    "products/cart/clear/"
  );

  return response.data;
};

// Cart Summary
export const getCartSummary = async () => {
  const response = await API.get(
    "products/cart/summary/"
  );

  return response.data;
};

// ======================================
// Shipping Address APIs
// ======================================

// Get All Addresses
export const getShippingAddresses = async () => {
  const response = await API.get("products/addresses/");
  return response.data;
};

// Get Default Address
export const getDefaultShippingAddress = async () => {
  const response = await API.get(
    "products/addresses/default/"
  );

  return response.data;
};

// Create Address
export const createShippingAddress = async (data) => {
  const response = await API.post(
    "products/addresses/",
    data
  );

  return response.data;
};

// Update Address
export const updateShippingAddress = async (
  id,
  data
) => {
  const response = await API.put(
    `products/addresses/${id}/`,
    data
  );

  return response.data;
};

// Delete Address
export const deleteShippingAddress = async (id) => {
  const response = await API.delete(
    `products/addresses/${id}/`
  );

  return response.data;
};

// Set Default Address
export const setDefaultShippingAddress = async (id) => {
  const response = await API.post(
    `products/addresses/${id}/set_default/`
  );

  return response.data;
};