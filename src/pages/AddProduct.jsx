import axios from 'axios';
import React, { useState } from 'react';

function AddProduct() {
  const [details, setDetails] = useState({
    name: "",
    price: "",
    quantity: "",
  });
  const { name, price, quantity } = details;
  const [image, setImage] = useState(null);
  const [successPopup, setSuccessPopup] = useState(false);

  const API_BASE_URL = "https://genixbill.onrender.com";

  function handleImageChange(e) {
    setImage(e.target.files[0]);
  }

  function handleChange(e) {
    setDetails({ ...details, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const payload = {
      ...details,
      price: Number(details.price),
      quantity: Number(details.quantity),
    };

    const formData = new FormData();
    if (image) {
      formData.append("imageFile", image);
    }
    formData.append(
      "product",
      new Blob([JSON.stringify(payload)], { type: "application/json" })
    );

    try {
      await axios.post(`${API_BASE_URL}/api/product`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setSuccessPopup(true);
      setDetails({ name: "", price: "", quantity: "" }); // reset to empty strings
      setImage(null);
      setTimeout(() => setSuccessPopup(false), 3000);
    } catch (error) {
      alert("Error adding product. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#130731] via-[#1a132d] to-black flex flex-col items-center justify-center px-6 py-10">
      <form
        onSubmit={handleSubmit}
        className="bg-gradient-to-br from-[#3a1a72] via-[#2a0f5f] to-[#1b0745] p-8 rounded-3xl shadow-xl w-full max-w-lg flex flex-col gap-6"
      >
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] text-center mb-8">
          Add New Product
        </h2>

        <input
          type="text"
          placeholder="Enter the product name"
          name="name"
          value={name}
          onChange={handleChange}
          required
          className="px-4 py-3 rounded-lg border border-purple-700 bg-[#2a1a5c] text-purple-200 placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="number"
          placeholder="Enter the product price"
          name="price"
          value={price}
          onChange={handleChange}
          required
          min={0}
          className="px-4 py-3 rounded-lg border border-purple-700 bg-[#2a1a5c] text-purple-200 placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="number"
          placeholder="Enter quantity"
          name="quantity"
          value={quantity}
          onChange={handleChange}
          required
          min={0}
          className="px-4 py-3 rounded-lg border border-purple-700 bg-[#2a1a5c] text-purple-200 placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="text-purple-300"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] text-black font-semibold py-3 rounded-lg hover:from-[#c17cff] hover:to-[#7e42e2] transition"
        >
          Submit
        </button>
      </form>

      {successPopup && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg animate-fadeInOut z-50">
          Product added successfully!
        </div>
      )}

      <style>{`
        @keyframes fadeInOut {
          0%, 100% { opacity: 0; }
          10%, 90% { opacity: 1; }
        }
        .animate-fadeInOut {
          animation: fadeInOut 3s ease forwards;
        }
      `}</style>
    </div>
  );
}

export default AddProduct;
