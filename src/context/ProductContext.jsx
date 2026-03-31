import React, { createContext, useEffect } from "react";
import axios from "axios";
import { useState } from "react";

export const ProductContext = createContext();

// Create axios instance with base URL configuration
export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api",
});

export default function ProductProvider({ children }) {
  const [qty, setQty] = useState(1);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All products");
  const [prod_cart, setProductCart] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("added")) || [];
      // Ensure cart is in new {id, qty} format
      if (Array.isArray(stored) && stored.length > 0) {
        if (typeof stored[0] === "object" && "id" in stored[0]) {
          // Already in new format
          return stored;
        } else if (typeof stored[0] === "number") {
          // Old format: convert array of IDs to {id, qty} format
          return stored.map((id) => ({ id, qty: 1 }));
        }
      }
      return [];
    } catch {
      return [];
    }
  });

  const getProducts = async () => {
    try {
      const res = await axiosInstance.get("/products");
      // Handle response format: {data: [...]} or direct array
      const products = Array.isArray(res.data) ? res.data : res.data.data;
      setProducts(products);
      setSelectedCategory("All products");
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const getcategories = async () => {
    try {
      const res = await axiosInstance.get("/categories");
      // Handle response format: {data: [...]} or direct array
      const categoriesData = Array.isArray(res.data) ? res.data : res.data.data;
      setCategories(categoriesData);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const getproductBycategories = async (categoryId, categoryName) => {
    try {
      // Fetch products for specific category using category ID
      const res = await axiosInstance.get(`/categories/${categoryId}/products`);
      // Handle response format: {data: [...]} or direct array
      const products = Array.isArray(res.data) ? res.data : res.data.data;
      setProducts(products);
      setSelectedCategory(categoryName);
    } catch (error) {
      console.error("Error fetching products by category:", error);
    }
  };

  useEffect(() => {
    getcategories();
    getProducts();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("added", JSON.stringify(prod_cart));
    } catch (e) {
      console.error("Failed to save cart to localStorage:", e);
    }
  }, [prod_cart]);

  // Helper function to add product to cart with quantity tracking
  const addToCart = (productId, quantity = 1) => {
    setProductCart((prev) => {
      const existingItem = prev.find((item) => item.id === productId);
      if (existingItem) {
        // Product already in cart: increase quantity
        return prev.map((item) =>
          item.id === productId ? { ...item, qty: item.qty + quantity } : item,
        );
      } else {
        // New product: add to cart
        return [...prev, { id: productId, qty: quantity }];
      }
    });
  };

  // Calculate total items in cart (sum of quantities)
  const cart_length = prod_cart.reduce((total, item) => total + item.qty, 0);

  return (
    <ProductContext.Provider
      value={{
        cart_length,
        qty,
        setQty,
        prod_cart,
        setProductCart,
        addToCart,
        products,
        categories,
        selectedCategory,
        getproductBycategories,
        getProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
