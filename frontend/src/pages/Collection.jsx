import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/frontend_assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'


const Collection = () => {
  const { products, search,showSearch } = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relavant')
  // useEffect(() => {
  //   setFilterProducts(products)
  // }, [])


  //To add categories like Men,Female,Kids
  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      //to remove
      setCategory(prev => prev.filter((item) => item !== e.target.value))
    }
    else {
      //to add
      setCategory(prev => [...prev, e.target.value])
    }
  }


  //To add categories like Topwear,BottomWear,Winderwear
  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      //to remove
      setSubCategory(prev => prev.filter((item) => item !== e.target.value))
    }
    else {
      //to add
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice()
    if (search && showSearch) {
      productsCopy = productsCopy.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
    }
    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category))
      //Here category is an array of mixed category 
    }
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
      //Here category is an array of mixed category 
    }
    setFilterProducts(productsCopy)
  }

  //Sort based on price 
  const sortProduct = () => {
    const fpCopy = filterProducts.slice()
    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)))
        break
      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)))
        break
      default:
        applyFilter()
        break
    }
  }

  useEffect(() => {
    applyFilter()
  }, [category, subCategory, search,showSearch])

  useEffect(() => {
    sortProduct()
  }, [sortType])

  useEffect(() => {
    console.log(category);
  }, [category])

  useEffect(() => {
    console.log(subCategory);
  }, [subCategory])

  return (<>
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filter Options */}
      <div className="min-w-60">
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'> FILTERS
          <img src={assets.dropdown_icon} className={`h-3 sm:hidden  ${showFilter ? 'rotate-90' : ''}`} alt="" />
        </p>
        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">
            CATEGORIES
          </p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className='flex gap-2'>
              <input type="checkbox" value={'Men'} onChange={toggleCategory} />
              Men
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Women'} onChange={toggleCategory} />
              Women
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" value={'Kids'} onChange={toggleCategory} />
              Kids
            </p>
          </div>
        </div>
        {/* Subcategory filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">
            TYPE
          </p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className='flex gap-2'>
              <input type="checkbox" onChange={toggleSubCategory} value={'Topwear'} />
              Topwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" onChange={toggleSubCategory} value={'Bottomwear'} />
              Bottomwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" onChange={toggleSubCategory} value={'Winterwear'} />
              Winderwear
            </p>
          </div>
        </div>

      </div>

      {/* Right Side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          <select onChange={(e) => setSortType(e.target.value)} className='text-sm border outline-0 pe-3  border-gray-600'>
            <option value="relavant">Sort by : Relavant</option>
            <option value="low-high">Sort by : Low to High</option>
            <option value="high-low">Sort by : High to Low </option>
          </select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {
            filterProducts.map((item, index) => (
              <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
            ))
          }
        </div>
      </div>


    </div>
  </>

  )
}

export default Collection