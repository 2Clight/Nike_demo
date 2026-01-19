import React from 'react'
import { star } from '../assets/icons'

const PopularProductCard = ({imgURL, name, price}) => {
  return (
    <div className='flex flex-col flex-1 w-full max-sm:w-full'>
      <img 
        src={imgURL}
        alt={`${name} shoe`}
        className='w-[282px] h-[282px] object-cover rounded-2xl'
       />
       <div className='mt-8 flex justify-start gap-2.5'>
        <img src={star} alt="star" width={24} height={24} />
        <p className='font-montserrat text-lg text-slate-gray'>(4.5)</p>
        
       </div>
       <h3 className='font-bold text-xl leading-normal font-palanquin'>{name}</h3>
        <p className='text-md font-semibold font-montserrat text-coral-red'>{price}</p>
    </div>
  )
}

export default PopularProductCard