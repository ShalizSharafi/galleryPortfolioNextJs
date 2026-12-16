import React from 'react'
import Image from 'next/image'
export default function AboutImage() {
  return (
    <figure className='w-full flex items-center justify-center '>
      <Image src={`/about/MehrnoushKamand.JPG`} alt='MehrnoushKamand' width={320} height={400}/>
    </figure>
  )
}
