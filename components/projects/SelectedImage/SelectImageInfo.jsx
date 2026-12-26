'use client'
import { useArtworkStore } from '@/app/store/artworkStore'
import React from 'react'

export default function SelectImageInfo({arts,title,desc,artists=[]}) {
  const selectedIndex = useArtworkStore((state)=>state.selectedIndex)
  const selected = arts[selectedIndex]

  const isPack = selected?.children?.length > 0
const aspectRatio = selected?.image?.asset?.metadata?.dimensions?.aspectRatio

const isWidePack = isPack && aspectRatio > 1.1

  return (
    <div className={`pt-5  flex flex-wrap content-end *:w-full *:flex *:items-center gap-5 lg:gap-7.5 ${
    isWidePack
      ? 'w-full'
      : selected?.children?.length > 0 ? 'lg:w-1/3 md:pl-0 lg:pl-5': 'w-full md:w-1/2 md:pl-5'}`}>
     {artists.map((val)=>{
      return(
        <h3 key={val.slug.current} className=' flex items-center  capitalize lg:text-start text-brandBlack justify-start w-full text-[20px]  lg:text-[24px]'>{val.name}</h3>
      )
     })}
     <div className='w-full flex flex-wrap gap-1 *:text-[14px] *:text-brandBlack *:w-full  *:flex  *:justify-start *:lg:justify-start'>
          <p className='font-bold'>Artist's Statement</p>
      <p className={` text-justify ${isWidePack ? 'lg:w-1/2!' : 'w-full'}`}>{desc}</p>
     </div>
    </div>
  )
}
