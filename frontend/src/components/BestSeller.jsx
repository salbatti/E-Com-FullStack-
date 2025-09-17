import React, { useContext, useEffect, useState } from 'react'
import { products } from '../assets/frontend_assets/assets'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const BestSeller = () => {
      const[bestSeller,setBestSeller]=useState([])
      const {products}=useContext(ShopContext)
      console.log("producrts");
      
      console.log(products);
      
      useEffect(()=>{
              const BestSeller=products.filter((item)=>(item.bestseller))

        setBestSeller(BestSeller.slice(0,5))
      },[products])
      console.log("myra");
      
      console.log(bestSeller);
      
  return (
    <div className='my-10'>
      <div className="text-center text-3xl py-8">
        <Title text1={'BEST'} text2={'SELLER'}/>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis itaque perferendis laudantium vel, sed deserunt.
        </p>
      </div>
     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
       {
                bestSeller.map((item,index)=>(
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
                ))
        }
      </div>
    </div>
  )
}

export default BestSeller