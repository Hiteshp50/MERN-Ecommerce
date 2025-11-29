
import React from 'react'
import ProductCard from '../products/ProductCard'
import { useGetProductsQuery } from '../products/productApi'
import ProductCardSkeleton from '../products/ProductCardSkeleton';


export default function Home() {
  const { isLoading, error, data } = useGetProductsQuery();

  if(isLoading) return <div className='grid grid-cols-4 gap-6 mt-4 items-start'>
    <ProductCardSkeleton />
    <ProductCardSkeleton />
    <ProductCardSkeleton />
    <ProductCardSkeleton />
    <ProductCardSkeleton />
    <ProductCardSkeleton />
    <ProductCardSkeleton />
    <ProductCardSkeleton />

  </div>

  if (error) return <h1 className='text-pink-950'>{error}</h1>

  return (
    <div className='p-2 h-100 place-items-center place-content-center'>
      <h1>Well come to Online shopping</h1>
      <div className='grid grid-cols-4 gap-6 mt-4 items-start'>
        {data && data.products.map((product)=>{
          return <ProductCard key={product._id} product={product}/>
        })}
      </div>
      
    </div>
  )
}
