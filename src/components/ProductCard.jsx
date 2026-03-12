import React from 'react'
import { IoCartOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  if (!product) return null
  const navigate = useNavigate()
  const {addToCart,cartItem} = useCart()
  console.log(cartItem)

  return (
    <div className="
      border border-gray-100 rounded-2xl cursor-pointer
      hover:scale-105 hover:shadow-2xl transition-all
      p-2 h-max bg-white
    ">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="bg-gray-100 aspect-square object-cover rounded-xl w-full"
        onClick={()=>navigate(`/products/${product.id}`)}
      />

      <h1 className="line-clamp-2 p-1 font-semibold text-gray-900">
        {product.title}
      </h1>

      <p className="my-1 text-lg text-gray-800 font-bold">
        ${product.price.toLocaleString()}
      </p>

      <button
          onClick={() => addToCart(product)}
          className="
            bg-linear-to-r from-red-500 to-purple-800
            px-3 py-2 text-lg rounded-md text-white w-full
            flex gap-1 items-center justify-center font-semibold
            cursor-pointer
            transition-all duration-300 ease-out
            hover:scale-[1.02] hover:shadow-lg
          "
        >
          <IoCartOutline className="w-6 h-6" />
          Add To Cart
</button>

    </div>
  )
}

export default ProductCard
