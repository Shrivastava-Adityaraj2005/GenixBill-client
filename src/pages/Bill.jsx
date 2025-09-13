import axios from 'axios';
import React, { useEffect, useState } from 'react';

function Bill() {
  const [checkout, setCheckout] = useState([]);
  const [final, setFinal] = useState(0);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = "https://genixbill.onrender.com";

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    calculateBill();
  }, [checkout]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const result = await axios.get(`${API_BASE_URL}/api/products`);
      const productsWithCart = result.data.map(p => ({
        ...p,
        cartQuantity: p.cartQuantity || 0
      }));
      setCheckout(productsWithCart);
    } catch (error) {
      console.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  };

  
  const increaseQuantity = (id) => {
    setCheckout(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, cartQuantity: p.cartQuantity + 1, quantity: p.quantity - 1 }
          : p
      )
    );
    axios.put(`${API_BASE_URL}/api/product/${id}`).catch(err => {
      console.error(err);
      // Revert in case of error
      setCheckout(prev =>
        prev.map(p =>
          p.id === id
            ? { ...p, cartQuantity: p.cartQuantity - 1, quantity: p.quantity + 1 }
            : p
        )
      );
    });
  };

  
  const decreaseQuantity = (id) => {
    setCheckout(prev =>
      prev.map(p =>
        p.id === id && p.cartQuantity > 0
          ? { ...p, cartQuantity: p.cartQuantity - 1, quantity: p.quantity + 1 }
          : p
      )
    );
    axios.put(`${API_BASE_URL}/api/product/reduce/${id}`).catch(err => {
      console.error(err);
      // Revert in case of error
      setCheckout(prev =>
        prev.map(p =>
          p.id === id
            ? { ...p, cartQuantity: p.cartQuantity + 1, quantity: p.quantity - 1 }
            : p
        )
      );
    });
  };

  const calculateBill = () => {
    const sum = checkout.reduce((acc, item) => {
      return acc + item.price * item.cartQuantity;
    }, 0);
    const totalWithTax = sum * 1.05; 
    setFinal(totalWithTax);
  };

  const subtotal = checkout.reduce(
    (acc, item) => acc + item.price * item.cartQuantity,
    0
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-purple-200 text-xl">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex justify-center items-start p-4 sm:p-8 bg-[#130731]">
      <div className="max-w-4xl w-full rounded-lg shadow-lg bg-gradient-to-b from-[#130731] via-[#1a132d] to-black text-purple-200 p-4 sm:p-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 sm:mb-8 text-center bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] bg-clip-text text-transparent">
          Final Bill
        </h2>

        
        <table className="hidden sm:table w-full table-auto border-collapse border border-purple-700 text-center">
          <thead>
            <tr className="bg-purple-800 text-purple-100">
              <th className="border border-purple-700 px-4 py-2">Name</th>
              <th className="border border-purple-700 px-4 py-2">Quantity</th>
              <th className="border border-purple-700 px-4 py-2">Price</th>
              <th className="border border-purple-700 px-4 py-2">Total</th>
              <th className="border border-purple-700 px-4 py-2">Edit</th>
            </tr>
          </thead>
          <tbody>
            {checkout.map(product => product.cartQuantity > 0 && (
              <tr key={product.id} className="odd:bg-purple-900 even:bg-purple-800">
                <td className="border border-purple-700 px-4 py-2">{product.name}</td>
                <td className="border border-purple-700 px-4 py-2">{product.cartQuantity}</td>
                <td className="border border-purple-700 px-4 py-2">${product.price.toFixed(2)}</td>
                <td className="border border-purple-700 px-4 py-2">
                  ${(product.price * product.cartQuantity).toFixed(2)}
                </td>
                <td className="border border-purple-700 px-4 py-2 flex justify-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(product.id)}
                    disabled={product.cartQuantity <= 0}
                    className={`text-2xl w-10 h-10 rounded-full font-bold ${product.cartQuantity > 0 ? "bg-purple-600 hover:bg-purple-700" : "bg-gray-600 cursor-not-allowed"} text-white`}
                  >
                    -
                  </button>
                  <button
                    onClick={() => increaseQuantity(product.id)}
                    className="text-2xl w-10 h-10 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold"
                  >
                    +
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-purple-800 text-purple-100 font-semibold">
              <td colSpan="3" className="text-right px-4 py-3">Subtotal:</td>
              <td className="border border-purple-700 px-4 py-3">${subtotal.toFixed(2)}</td>
              <td></td>
            </tr>
            <tr className="bg-purple-800 text-purple-100 font-semibold">
              <td colSpan="3" className="text-right px-4 py-3">Tax (5%):</td>
              <td className="border border-purple-700 px-4 py-3">${(final * 0.05 / 1.05).toFixed(2)}</td>
              <td></td>
            </tr>
            <tr className="bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] text-black font-bold text-lg">
              <td colSpan="3" className="text-right px-4 py-4">Total:</td>
              <td className="border border-purple-700 px-4 py-4">${final.toFixed(2)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>

        <div className="sm:hidden">
          {checkout.map(product => product.cartQuantity > 0 && (
            <div key={product.id} className="bg-purple-900 mb-4 rounded-lg p-4 shadow-sm flex flex-col gap-2">
              <div className="flex justify-between"><span>Name:</span><span>{product.name}</span></div>
              <div className="flex justify-between"><span>Quantity:</span><span>{product.cartQuantity}</span></div>
              <div className="flex justify-between"><span>Price:</span><span>${product.price.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Total:</span><span>${(product.price * product.cartQuantity).toFixed(2)}</span></div>
              <div className="flex justify-center gap-4 mt-2">
                <button
                  onClick={() => decreaseQuantity(product.id)}
                  disabled={product.cartQuantity <= 0}
                  className={`text-xl w-10 h-10 rounded-full font-bold ${product.cartQuantity > 0 ? "bg-purple-600 hover:bg-purple-700" : "bg-gray-600 cursor-not-allowed"} text-white`}
                >
                  -
                </button>
                <button
                  onClick={() => increaseQuantity(product.id)}
                  className="text-xl w-10 h-10 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold"
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <div className="bg-purple-800 rounded-lg p-4 text-purple-100 font-semibold space-y-2">
            <div className="flex justify-between"><span>Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax (5%):</span><span>${(final * 0.05 / 1.05).toFixed(2)}</span></div>
            <div className="flex justify-between bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] text-black font-bold text-lg rounded-md p-2">
              <span>Total:</span><span>${final.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Bill;
