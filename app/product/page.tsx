'use client'
import React, { useEffect} from 'react'
import { useGetProducts } from '../hook/product/query'
import ProductCard from '../content/productCard'
import Minibar from '../content/minibar'
import SearchModal from '../content/SearchModal'
import ProductCardSkeleton from '@/components/ui/productCardSkeleton'

export default function ProductPage() {
  const [search, setSearch] = React.useState('')
  const [debouncedSearch, setDebouncedSearch] = React.useState("")
  const [category, setCategory] = React.useState('');



  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  const {data, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetProducts({
    limit: 6,
    search: debouncedSearch
  })

  if(isError) {
    return <p className='flex items-center justify-center'>Error loading product card...</p>
  }

  const products = data?.pages.flatMap((data) => data.data ) ?? []
  const filteredProducts = (category ? products.filter((product) => product.category === category) : products).sort((a, b) => new Date(b?.updatedAt).getTime() - new Date(a?.updatedAt).getTime() )
 
  return (
    <div className='container-layout w-[100%]' >
      <div className=' px-section w-full'>
      <div className='flex items-center justify-between sticky h-16 z-20 top-18 bg-white/80 dark:bg-black/80 backdrop-blur-md w-full'>
        <Minibar category={category} setCategory={setCategory} />
        <SearchModal search={search} setSearch={setSearch} />
      </div>

      <div className=' grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-[2rem] w-full'>
        {
          isLoading ? (
            Array.from({length: 6}).map((_, index) => {
              return <ProductCardSkeleton key={index}/>
            })
          ) : (
          filteredProducts?.map((product) => 
            (
              <ProductCard key={product._id} product={product}/> 
            )
            ))
        }
      </div>
      {hasNextPage && (
        <div className='flex items-center justify-center mt-2'>
        <button onClick={() => fetchNextPage()}
          className='cursor-pointer'
        >
          {isFetchingNextPage ? 'Loading...' : 'Load more'}
        </button>
        </div>
      )}
    </div>
    </div> 
  )
}



