import React from 'react'
import Image from 'next/image'

export default function SelectedImage({src,alt}) {
  return (
    <figure className=' border w-78.75'>
           <Image src={src} alt={alt} width={300} height={400} className='w-full h-auto'/>
          </figure>
  )
}
