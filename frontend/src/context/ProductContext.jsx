import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    getProducts,
    getCategories,
    getWishlist,
    addWishlist,
    removeWishlist,

    getCart,
    addCart,
    updateCart,
    removeCart,
    clearCartApi,
    getCartSummary,
} from "../api/productApi";
import {
    getShippingAddresses,
    getDefaultShippingAddress,
    createShippingAddress,
    updateShippingAddress,
    deleteShippingAddress,
    setDefaultShippingAddress,
} from "../api/productApi";

import toast from "react-hot-toast";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

    // ==========================================
    // Products
    // ==========================================

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const [searchQuery, setSearchQuery] =
        useState("");

    // ==========================================
    // Quick View
    // ==========================================

    const [selectedProduct, setSelectedProduct] =
        useState(null);

    const [isQuickViewOpen, setIsQuickViewOpen] =
        useState(false);

    // ==========================================
    // Wishlist
    // ==========================================

    const [wishlist, setWishlist] = useState([]);




    // ==========================================
    // Initial Load
    // ==========================================

    useEffect(() => {

        const fetchData = async () => {

            try {

                // Products
                const productData = await getProducts();

                setProducts(productData.results || productData);

                // Categories
                const categoryData = await getCategories();

                setCategories([
                    { id: 0, name: "All" },
                    ...(categoryData.results || categoryData),
                ]);

                // Don't call protected APIs if user isn't logged in
                const token = localStorage.getItem("accessToken");

                if (!token) {
                    return;
                }

                // Wishlist
                try {
                    const wishlistData = await getWishlist();

                    setWishlist(
                        wishlistData.results || wishlistData
                    );
                } catch {
                    setWishlist([]);
                }

                // Cart
                try {
                    const cartResponse = await getCart();

                    setCart(cartResponse.items || []);

                    const summary = await getCartSummary();

                    setCartSummary(summary);

                } catch (error) {
                    console.error(error);
                }

                // Shipping
                await loadShippingAddresses();

            } catch (error) {

                console.error(error);

                toast.error("Unable to load products.");

            }

        };

        fetchData();

    }, []);

    // ==========================================
    // Wishlist Functions
    // ==========================================

    const toggleWishlist = async (product) => {

        try {

            const existingItem =
                wishlist.find(
                    (item) =>
                        item.product === product.id
                );

            // Remove
            if (existingItem) {

                await removeWishlist(
                    existingItem.id
                );

                setWishlist((prev) =>
                    prev.filter(
                        (item) =>
                            item.id !==
                            existingItem.id
                    )
                );

                toast.success(
                    "Removed from Wishlist"
                );

                return;
            }

            // Add
            await addWishlist(product.id);

            const wishlistData =
                await getWishlist();

            setWishlist(
                wishlistData.results ||
                wishlistData
            );

            toast.success(
                "Added to Wishlist"
            );

        } catch (error) {

            console.error(error);

            if (
                error.response?.status === 401
            ) {

                toast.error(
                    "Please login first."
                );

            } else {

                toast.error(
                    "Wishlist update failed."
                );

            }

        }

    };

    const removeFromWishlist = async (
        wishlistId
    ) => {

        try {

            await removeWishlist(
                wishlistId
            );

            setWishlist((prev) =>
                prev.filter(
                    (item) =>
                        item.id !==
                        wishlistId
                )
            );

            toast.success(
                "Removed from Wishlist"
            );

        } catch (error) {

            console.error(error);

            toast.error(
                "Unable to remove item."
            );

        }

    };

    const isWishlisted = (
        productId
    ) => {

        return wishlist.some(
            (item) =>
                item.product === productId
        );

    };

    // ==========================================
    // Cart
    // ==========================================
    // ==========================================
    // Cart
    // ==========================================

    const [cart, setCart] = useState([]);
    const [cartSummary, setCartSummary] = useState({});

    const addToCart = async (product) => {

        try {

            await addCart(product.id, 1);

            const cartResponse =
                await getCart();

            setCart(cartResponse.items || []);

            const summary =
                await getCartSummary();

            setCartSummary(summary);

            toast.success("Added To Cart");

        } catch (error) {

            console.error(error);

            toast.error("Unable to add cart.");

        }

    };

    const removeFromCart = async (itemId) => {

        try {

            await removeCart(itemId);

            const cartResponse =
                await getCart();

            setCart(cartResponse.items || []);

            const summary =
                await getCartSummary();

            setCartSummary(summary);

            toast.success("Removed");

        } catch (error) {

            console.error(error);

        }

    };

    const updateCartQuantity = async (
        itemId,
        action
    ) => {

        const item = cart.find(
            (i) => i.id === itemId
        );

        if (!item) return;

        let quantity =
            action === "increase"
                ? item.quantity + 1
                : item.quantity - 1;

        if (quantity < 1)
            quantity = 1;

        try {

            await updateCart(
                itemId,
                quantity
            );

            const cartResponse =
                await getCart();

            setCart(cartResponse.items || []);

            const summary =
                await getCartSummary();

            setCartSummary(summary);

        } catch (error) {

            console.error(error);

        }

    };

    const clearCart = async () => {

        try {

            await clearCartApi();

            setCart([]);

            setCartSummary({});

            toast.success("Cart Cleared");

        } catch (error) {

            console.error(error);

        }

    };
    const [shippingAddresses, setShippingAddresses] = useState([]);
    const [defaultShippingAddress, setDefaultShippingAddress] = useState(null);
    const loadShippingAddresses = async () => {
        try {
            const addresses =
                await getShippingAddresses();

            setShippingAddresses(
                addresses.results || addresses
            );

            try {
                const defaultAddress =
                    await getDefaultShippingAddress();

                setDefaultShippingAddress(
                    defaultAddress
                );

            } catch {
                setDefaultShippingAddress(
                    null
                );
            }

        } catch (error) {
            console.error(error);
        }
    };
    // ==========================================
    // Coupon
    // ==========================================

    const [coupon, setCoupon] =
        useState(null);

    const applyCoupon = (
        code,
        subtotal
    ) => {

        const couponCode =
            code.trim().toUpperCase();

        switch (couponCode) {

            case "WELCOME10":

                setCoupon({
                    code: couponCode,
                    discount:
                        subtotal * 0.10,
                });

                toast.success(
                    "Coupon Applied"
                );

                break;

            case "SHOP20":

                setCoupon({
                    code: couponCode,
                    discount:
                        subtotal * 0.20,
                });

                toast.success(
                    "20% Discount Applied"
                );

                break;

            case "SAVE500":

                setCoupon({
                    code: couponCode,
                    discount: 500,
                });

                toast.success(
                    "₹500 Discount Applied"
                );

                break;

            default:

                setCoupon(null);

                toast.error(
                    "Invalid Coupon"
                );

        }

    };

    const removeCoupon = () => {

        setCoupon(null);

        toast.success(
            "Coupon Removed"
        );

    };

    // ==========================================
    // Payment Method
    // ==========================================

    const [
        paymentMethod,
        setPaymentMethod,
    ] = useState(
        "Cash on Delivery"
    );

    // ==========================================
    // Filter Products
    // ==========================================

    const filteredProducts =
        useMemo(() => {

            return products.filter(
                (product) => {

                    const categoryMatch =
                        selectedCategory ===
                        "All" ||
                        product
                            .category_details
                            ?.name ===
                        selectedCategory;

                    const searchMatch =
                        product.name
                            .toLowerCase()
                            .includes(
                                searchQuery.toLowerCase()
                            );

                    return (
                        categoryMatch &&
                        searchMatch
                    );

                }
            );

        }, [
            products,
            selectedCategory,
            searchQuery,
        ]);
    // ==========================================
    // Provider
    // ==========================================

    return (
        <ProductContext.Provider
            value={{
                // Products
                products,
                categories,
                filteredProducts,

                // Filters
                selectedCategory,
                setSelectedCategory,

                searchQuery,
                setSearchQuery,

                // Quick View
                selectedProduct,
                setSelectedProduct,

                isQuickViewOpen,
                setIsQuickViewOpen,

                // Wishlist
                wishlist,
                toggleWishlist,
                removeFromWishlist,
                isWishlisted,

                // Cart
                cart,
                setCart,
                cartSummary,
                addToCart,
                removeFromCart,
                updateCartQuantity,
                clearCart,
                // Shipping Address
                shippingAddresses,
                defaultShippingAddress,
                loadShippingAddresses,
                createShippingAddress,
                updateShippingAddress,
                deleteShippingAddress,
                setDefaultShippingAddress,
                // Coupon
                coupon,
                applyCoupon,
                removeCoupon,

                // Payment
                paymentMethod,
                setPaymentMethod,
            }}
        >
            {children}
        </ProductContext.Provider>
    );

};

export const useProductContext = () =>
    useContext(ProductContext);