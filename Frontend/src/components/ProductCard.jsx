import React from 'react'
import axios from 'axios'

const ProductCard = ({product}) => {

   const handleCheckout = async () => {
  try {
    const response = await axios.post("http://localhost:5000/create-checkout-session", {
      product,
    });
    window.location.href = response.data.url;
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="fancy-card bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm mx-auto transform transition hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative image-wrap rounded-xl overflow-hidden bg-gradient-to-b from-gray-50 to-white p-4 flex items-center justify-center">
        <img src={product.image} alt={product.name} className="w-64 h-64 object-contain rounded-md transition-transform duration-500 hover:scale-105" />
        <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full font-semibold">Best Seller</div>
      </div>

      <h2 className='text-xl font-semibold mt-4 text-center text-gray-800'>{product.name}</h2>
      <p className='text-gray-500 text-center mt-1'>${product.price}</p>

      <div className="mt-4">
        <button onClick={handleCheckout} className='w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2'>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h18v4H3V3zM3 11h18v10H3V11z" />
          </svg>
          Buy Now
        </button>
      </div>
    </div>
  )
}

export default ProductCard
