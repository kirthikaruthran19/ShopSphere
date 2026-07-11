import API from "./axios";

// ==============================
// Get All Shipping Addresses
// ==============================

export const getShippingAddresses = async () => {
    const response = await API.get(
        "products/addresses/"
    );

    return response.data;
};

// ==============================
// Get Default Address
// ==============================

export const getDefaultShippingAddress = async () => {
    const response = await API.get(
        "products/addresses/default/"
    );

    return response.data;
};

// ==============================
// Create Address
// ==============================

export const createShippingAddress = async (data) => {
    const response = await API.post(
        "products/addresses/",
        data
    );

    return response.data;
};

// ==============================
// Update Address
// ==============================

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

// ==============================
// Delete Address
// ==============================

export const deleteShippingAddress = async (
    id
) => {
    const response = await API.delete(
        `products/addresses/${id}/`
    );

    return response.data;
};

// ==============================
// Set Default Address
// ==============================

export const setDefaultShippingAddress = async (
    id
) => {
    const response = await API.post(
        `products/addresses/${id}/set_default/`
    );

    return response.data;
};