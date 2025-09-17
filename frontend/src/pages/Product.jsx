import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/frontend_assets/assets'
import RelatedProducts from '../components/RelatedProducts'

const Product = () => {

  const { productId } = useParams()
  // console.log(productId);
  const { products, currency ,addToCart} = useContext(ShopContext)
  const [productData, setProductData] = useState(false)
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')

  const fetProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        console.log(productData);
        setImage(item.image[0])
        // console.log(image);
        return null;
      }
    })
  }

  useEffect(() => {
    fetProductData()
  }, [productId, products])


  // useEffect(() => {
  //   const data = products.find((item) => item._id === productId)
  //   setProductData(data)
  // },[productData, products])


  
  return productData ? (
    <>
      <div className='border-t-2 pt-10 transition-opacity ease-in
     duration-100 opacity-100 flex'>
        {/* Product Data */}
        <div className="flex-1 gap-12 sm:gap-12  flex">

          {/* Product Images */}
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:w-[18.7%] ">
            {/* {
              productData.image.map((item, index) => (
                <img src={item} key={index} alt="" className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'/>
              )
            } */}
            {
              productData.image.map((item, index) => (
                <img
                  src={item}
                  key={index}
                  alt=""
                  onClick={() => setImage(item)}
                  className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                />
              ))
            }

          </div>
          <div className=" w-full ">
            <img src={image} alt="" className='w-[80%]' />
          </div>


        </div>

        {/* Product Info */}
        <div className="flex-1">
          <p className='font-medium text-2xl mt-2'>{productData.name}</p>
          <div className="flex gap-1 mt-2 items-center w-[15px]">
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_dull_icon} alt="" />
            <p className='pl-2'>(122)</p>
          </div>
          <p className="mt-5 text-gray-500 w-4/5">
            {currency}
            {
              productData.description
            }
          </p>
          <div className="flex flex-col gap-2 my-8">
            <p>Select Size</p>
            <div className="flex gap-2 my-8">
              {
                productData.sizes.map((item, key) => (
                  <button onClick={() => setSize(item)} className={`border border-amber-50 py-2 px-4 bg-gray-100 cursor-pointer ${item === size ? ' border-amber-400' : 'border-0'}`}>
                    {item}
                  </button>
                ))
              }
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id,size)} className='bg-black  text-white px-8 py-3 text-sm active:bg-gray-700 cursor-pointer transition transform ease-out duration-50'>
            Add to Cart
          </button>
          <hr className='mt-8 w-4/5' />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p> 100% Orginal product</p>
            <p> Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>


      </div>
      {/* Description & Review Section */}
      <div className="mt-20">
        <div className="flex">
          <p className="border px-5 py-3 text-sm cursor-pointer">
            Description
          </p>
          <p className="border px-5 py-3 text-sm cursor-pointer">
            Reviews(122)
          </p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>
            An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer..</p>
          <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
        </div>
        {/* Display Relate Products */}
        <RelatedProducts category={productData.category} subcategory={productData.subCategory} />
      </div>
    </>
  )
    :
    <div className="opacity-0">
    </div>
}

export default Product