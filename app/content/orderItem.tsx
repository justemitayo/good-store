import React from 'react'
import { orderItem } from '../types/order'

interface prop {
  item: orderItem
}

export default function OrderItem({item}: prop) {
  return (
        <div  className='w-full max-w-[400px] h-[160px] shrink-0 overflow-hidden bg-transparent border border-purple-600 rounded-lg flex items-center gap-4'>
          <img alt='' src={item.image?.url} className='w-[35%] h-full object-cover rounded-l-lg' />
          <div className=' flex flex-col gap-4 w-[65%] pr-3'>
            <div className='flex items-center justify-between w-full'>
              <h3>{item.name}</h3>
            </div>
            <div className='flex flex-col gap-2'>
            {
              item.option.map((option, index) => (
                <p key={index}>
                  {option.title}: {option.value}
                </p>
              )
              )
            }
            </div>
            <div className='w-full flex items-center justify-between'>
              <div className='w-[3.5rem] h-[2rem] bg-purple-600 flex items-center p-[5px] justify-center rounded-lg'>
                <p className='text-white text-xs'>{item.quantity }</p>
              </div>
              <h2 className='text-lg flex items-center'><span className='text-2xl'>$</span>{(Math.round(item.price * item.quantity * 100 ) /100).toFixed(2)}</h2>
            </div>
          </div>
        </div>
  )
}
