'use client'
import React from 'react'
import SelectControl from '../SelectControl/SelectControl'
import SelectImageInfo from './SelectImageInfo'
import { useArtworkStore } from '@/app/store/artworkStore'
import SelectedImage from './SelectedImage'

export default function SelectedImageComponent({componentWidth,arts}) {
       const selectedIndex = useArtworkStore((state)=>state.selectedIndex)
       const selected = arts[selectedIndex]
  return (
   <>
    <div className={`${componentWidth} *:border flex flex-wrap gap-12.5 md:gap-0 content-end  justify-center`}>
      <div className='w-full  flex justify-center  items-center md:justify-end md:w-1/2'>
        <SelectedImage src={selected.src} alt={selected.title}/>
      </div>
      <SelectImageInfo title={selected.title} desc={selected.description}/>
    </div>
    <SelectControl/>
   </>
  )
}
