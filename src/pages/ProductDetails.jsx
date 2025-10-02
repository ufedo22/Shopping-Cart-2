import React, { useContext, useEffect } from "react";
import {  useParams } from "react-router-dom";
import { ShoppingCartContext } from "../Context/CreateContext";

const ProductDetails = () => {
  const { id } = useParams();
  // const navigate = useNavigate()
  const { ProductDetails, setProductDetails, setLoading, loading, handleAddToCart, cartItems } = useContext(ShoppingCartContext);

  async function fetchProductDetails() {
    const apiResponse = await fetch(`https://dummyjson.com/products/${id}`);
    const result = await apiResponse.json();
    if(result){
      setLoading(false) ;
      setProductDetails(result)
    };
     

  }
  useEffect(() => {
    fetchProductDetails();
  }, [id]);


if(loading) return <h1>Product Details loading! please wait...</h1>
  return ( 
    <div>
      <div className="p-6 lg:max-w-7xl max-w-4xl mx-auto">
        <div className="grid items-center grid-cols-1 lg:grid-cols-5 gap-12 shadow-sm p-6">
          <div className="lg:col-span-3 w-full lg:sticky top-0 text-center">
            <div className="px-4 py-10 rounded-xl shadow-lg relative">
              <img className="w-4/5 rounded object-cover"
              src={ProductDetails?.thumbnail}
              alt={ProductDetails?.title}
              />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-6 mx-auto">
              {
                ProductDetails?.images?.length > 0 ? ProductDetails?.images.map(imageItem => <div className="rounded-xl p-4 shadow-md" key={imageItem}>
                  <img src={imageItem}
                  alt="product secondary image"
                  className="w-24 cursor-pointer"/>
                </div>): null
              }
            </div>
          </div>
          <div className="lg:col-span-2">
              <h2 className="text-2xl font-extrabold text-[#333333] ">{ProductDetails?.title}</h2>
              <div className="flex flex-wrap gap-4 mt-4">
                <p className="text-xl font-bold">{ProductDetails?.price}</p>
              </div>
              <div>
                {/* <button disabled={ ProductDetails ? cartItems.findIndex(item => item.id === ProductDetails.id ) > 1 : false} onClick={()=> handleAddToCart(ProductDetails > 1)} className=" mt-5 min-w-[200px] px-4 py-3 border-[#333] bg-transparent text-sm font-semibold rounded disabled:opacity-65" >Add to Cart</button> */}
                <button
  
  onClick={() => handleAddToCart(ProductDetails)}
  className="mt-5 min-w-[200px] px-4 py-3 border-[#333] bg-transparent text-sm font-semibold rounded disabled:opacity-65"
>
  Add to Cart
</button>

              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
