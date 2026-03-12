import React from 'react'
import {useNavigate} from 'react-router-dom'
import { useCart } from '../context/CartContext'


const ProductListView = ({product}) => {
  const navigate = useNavigate()
  const {addToCart} = useCart()
  return (
    <div className='space-y-4 mt-2 rounded-md'>
      <div className="bg-gray-100 flex gap-7 items-center p-2 rounded-md">
        <img src={product.thumbnail}
         alt={product.title}
         className='h-60 w-60 rounded-md cursor-pointer'
         onClick={()=>navigate(`/products/${product.id}`)} />
         <div className='space-y-2'>
          <h1 className='font-bold text-xl line-clamp-3 hover:text-red-400 cursor-pointer w-full'>{product.title}</h1>
          <p className="text-gray-600 text-sm line-clamp-2">
  {product.description}
</p>

          <p className='font-semibold flex items-center text-lg'>
            <span className='text-4xl cursor-pointer'>
            {product.price}</span>({product.discountPercentage}% off)</p>
            <p>FREE delivery <span className='font-semibold'><span className='font-semibold'>Fri, Tomorrow, 17 Apr</span> <br /> </span></p>
            <button onClick={()=>addToCart(product)} className='bg-red-500 cu text-white px-3 py-1 rounded-md'>Add to Cart</button>
         </div>
      </div>
    </div>
  )
}

export default ProductListView
