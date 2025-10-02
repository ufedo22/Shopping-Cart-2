import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCartContext } from "../Context/CreateContext";

const ProductItem = ({ product }) => {
//   if (!product) return null;
const navigate = useNavigate()
function handleNavigateToProductDetails(getCurrentProductId){
 navigate(`/product-details/${getCurrentProductId}`)
}
const {handleAddToCart, cartItems} = useContext(ShoppingCartContext)
  return (
    <div className="relative group border border-cyan-700 p-6 cursor-pointer">
        <div className="overflow-hidden aspect-w-1 aspect-h-1">
            <img src={product?.thumbnail} alt={product?.title}
            className="object-cover w-full h-full transition-all duration-300 group-hover:scale-125" />
        </div>
        <div className="flex items-start justify-between mt-4 space-x-4">
            <div className="font-bold text-gray-100 sm:text-sm text-xs md:text-base">
                <p className='w-[100px] overflow-hidden text-ellipsis whitespace-nowrap text-gray-800'>{product?.title}</p>
            </div>
            <div className="text-right">
                <p className="text-xs font-bold text-gray-900 sm:text-sm md:text-[14px] ">{product?.price}</p>
            </div>
        </div>
        <button onClick={()=>handleNavigateToProductDetails(product?.id)} className="px-5 mt-5 w-full py-2 rounded-none bg-black text-white font-bold">View Details</button>
        <button disabled={
            cartItems.findIndex(item => item.id === product?.id)} className="px-5 mt-5 w-full py-2 rounded-none bg-black text-white font-bold disabled:opacity-65" onClick={()=> handleAddToCart(product)}>Add To Cart</button>
    </div>
  );
};

export default ProductItem;
