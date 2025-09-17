import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/frontend_assets/assets'
import CartTotal from '../components/CartTotal'

const Cart = () => {
  const { cartItems, products, currency, updateQuantity ,navigate} = useContext(ShopContext)
  const [cartData, setCartData] = useState([])

  useEffect(() => {

    const tempData = []
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item]
          })
        }
      }
    }

    setCartData(tempData)
  }, [cartItems])
  return (
    <div className='border-t pt-14'>
      {/* <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
              {
                  latestProducts.map((item,index)=>(
                      <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
                  ))
              }
          </div> */}

      <div className="text-2xl mb-3">
        <Title text1={'YOUR '} text2={'CART'} />
      </div>
      {
        cartData.map((item, index) => {
          const productData = products.find((product) => product._id == item._id)
          return (
            <>
              <div key={index} className='py-4 min-h-[110px] border-t border-b' >
                <div className="flex items-start gap-6 w-full">
                  <img src={productData.image} alt="" className='w-16 sm:w-20' />
                  <div className='w-full'>
                    <p className="text-xs sm:text-lg font-medium">
                      {productData.name}
                    </p>
                    <div className="w-full flex  justify-between items-center">
                      <div className="flex items-center gap-5 mt-2">
                        <p>{currency}{productData.price}</p>
                        <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50'>{item.size}</p>
                      </div>

                      <input onChange={(e) => e.target.value === '0' || e.target.value === '' ? null : updateQuantity(item._id, item.size, Number(e.target.value))} type="number" className='border max-w-10 sm:max-w-20 sm:px-2 py-1' min={1} defaultValue={item.quantity} />
                      <img onClick={() => updateQuantity(item._id, item.size, 0)} className='w-4 mr-4 sm:w-5 cursor-pointer' src={assets.bin_icon} alt="" />
                      {/* <img src={assets.bin_icon} onClick={() => updateQuantity(item._id, item.size, 0)} className='w-4 mr-4 sm:w-5 cursor-pointer' alt="" />          */}
                    </div>
                  </div>

                </div>

              </div>

            </>
          )
        })
      }

      <div className="flex   justify-end my-20">
        <div className="flex flex-col">
          <div className="w-full sm:w-[450px] ">
            <CartTotal />
          </div>
          <div className="w-full sm:w-[450px]  text-end mt-10">
            <button onClick={()=>navigate('/place-order')} className='bg-black text-white cursor-pointer py-2 px-2 '>
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Cart