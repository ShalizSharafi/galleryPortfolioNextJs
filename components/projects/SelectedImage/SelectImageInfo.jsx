import React from 'react'

export default function SelectImageInfo({title,desc}) {
  return (
    <div className='w-full md:w-1/2 *:border flex flex-wrap content-end gap-2.5 *:w-full *:flex *:items-center *:justify-start justify-center px-12.5'>
     <h3 className='mb-10'>{title}</h3>
     <p>{desc}</p>
    </div>
  )
}
