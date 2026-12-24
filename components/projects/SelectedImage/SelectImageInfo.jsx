'use client'
import { useArtworkStore } from '@/app/store/artworkStore'
import React from 'react'

export default function SelectImageInfo({arts,title,desc,artists=[]}) {
  const selectedIndex = useArtworkStore((state)=>state.selectedIndex)
  const selected = arts[selectedIndex]
  return (
    <div className={` flex flex-wrap content-end *:w-full *:flex *:items-center   gap-5 lg:gap-7.5   ${selected?.children?.length > 0 ? 'lg:w-1/3 md:pl-0 lg:pl-10' : 'w-full md:w-1/2 md:pl-10'}`}>
     <h3 className=' font-[CrimsonText] flex items-center justify-center capitalize lg:text-start text-brandBlack lg:justify-start w-full  text-[24px]'>{title}</h3>
     <div className='w-full flex flex-wrap gap-1 *:text-[14px] *:text-brandBlack *:w-full *:flex  *:justify-start *:lg:justify-start'>
      {artists.map((val)=>{
        return(
          <p className='font-bold text-justify ' key={val.slug.current}>{val.name}</p>
        )
      })}
      <p className={` ${selected?.children?.length > 0 ? 'md:w-2/3! lg:w-full!' : ''}`}>{desc}</p>
     </div>
    </div>
  )
}
