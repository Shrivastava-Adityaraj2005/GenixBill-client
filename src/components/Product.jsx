import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const baseURL = "https://genixbill.onrender.com";

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${baseURL}/api/products`);

      const productsWithImages = response.data.map((product) => {
        let base64Image = null;

        if (product.imageData) {
          if (typeof product.imageData === "string") {
            // Already Base64 string from backend
            base64Image = product.imageData;
          } else if (product.imageData.data) {
            // Buffer object { type: 'Buffer', data: [...] }
            base64Image = byteArrayToBase64(product.imageData.data);
          }
        }

        return { ...product, base64Image, cartQuantity: 0 };
      });

      setProducts(productsWithImages);
    } catch (error) {
      console.error("Error loading products", error);
    } finally {
      setLoading(false);
    }
  };

  const byteArrayToBase64 = (byteArray) => {
    const uint8Array = new Uint8Array(byteArray);
    let binary = "";
    for (let i = 0; i < uint8Array.length; i++) {
      binary += String.fromCharCode(uint8Array[i]);
    }
    return window.btoa(binary);
  };

  // Optimistic UI update for Add to Cart
  const addToCart = async (productId) => {
    // Update UI immediately
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === productId
          ? { ...p, quantity: p.quantity - 1, cartQuantity: (p.cartQuantity || 0) + 1 }
          : p
      )
    );

    try {
      await axios.put(`${baseURL}/api/product/cart/${productId}`);
      await axios.put(`${baseURL}/api/product/${productId}`);
    } catch (error) {
      console.error("Error adding to cart:", error);

      // Revert UI if failed
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === productId
            ? { ...p, quantity: p.quantity + 1, cartQuantity: p.cartQuantity - 1 }
            : p
        )
      );
    }
  };

  // Optimistic UI update for Delete
  const deleteProduct = async (productId) => {
    const backup = [...products];
    setProducts(products.filter((p) => p.id !== productId));

    try {
      await axios.delete(`${baseURL}/api/product/${productId}`);
    } catch (error) {
      console.error("Error deleting product:", error);
      setProducts(backup); // revert on error
    }
  };

  // Optimistic UI update for Edit Quantity
  const editQuantity = async (productId) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === productId ? { ...p, quantity: p.quantity + 1 } : p
      )
    );

    try {
      await axios.put(`${baseURL}/api/product/${productId}`);
    } catch (error) {
      console.error("Error editing quantity:", error);
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === productId ? { ...p, quantity: p.quantity - 1 } : p
        )
      );
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-[#2c1361] via-[#1a0f41] to-black text-purple-200 px-6 py-10 flex justify-center">
      <div className="max-w-7xl w-full">
        <h1 className="text-4xl font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] text-center tracking-wide">
          Product Catalog
        </h1>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {loading ? (
            <p className="text-center col-span-full text-lg font-light">
              Loading products...
            </p>
          ) : products.length === 0 ? (
            <p className="text-center col-span-full text-lg font-light">
              No products available
            </p>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="bg-gradient-to-br from-[#3a1a72] via-[#2a0f5f] to-[#1b0745] rounded-3xl p-5 shadow-lg border border-purple-800/40 flex flex-col items-center text-center transition-transform hover:scale-105 hover:-translate-y-2 duration-300"
              >
                {product.base64Image ? (
                  <img
                    src={`data:${product.imageType};base64,${product.base64Image}`}
                    alt={product.name}
                    style={{ width: "150px", height: "150px", objectFit: "cover" }}
                  />
                ) : (
                  <p>No image available</p>
                )}

                <h2 className="text-xl font-bold bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] bg-clip-text text-transparent mb-1">
                  {product.name}
                </h2>

                <p className="text-purple-300 font-semibold mb-2">Price: ${product.price}</p>
                <p
                  className={`mb-4 font-semibold ${
                    product.quantity <= 0 ? "text-red-500" : "text-purple-300"
                  }`}
                >
                  Quantity: {product.quantity <= 0 ? "Out of Stock" : product.quantity}
                </p>

                <div className="flex flex-col gap-3 w-full">
                  <Link
                    to={`/edit/${product.id}`}
                    className="bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] text-black py-2 rounded-lg font-semibold hover:from-[#c17cff] hover:to-[#7e42e2] transition"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => addToCart(product.id)}
                    disabled={product.quantity <= 0}
                    className={`py-2 rounded-lg font-semibold transition ${
                      product.quantity > 0
                        ? "bg-purple-700 hover:bg-purple-800 text-white cursor-pointer"
                        : "bg-gray-700 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="py-2 rounded-lg font-semibold bg-red-700 hover:bg-red-800 text-white transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Product;
