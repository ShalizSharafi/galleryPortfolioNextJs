'use client'
import React from 'react'
import SelectImageInfo from './SelectImageInfo'
import { useArtworkStore } from '@/app/store/artworkStore'
import SelectedImage from './SelectedImage'
import SelectControl from '../SelectControl/SelectControl'
import { urlFor } from '@/sanity/lib/image'

export default function SelectedImageComponent({componentWidth,arts}) {
       const selectedIndex = useArtworkStore((state)=>state.selectedIndex)
       const selected = arts[selectedIndex]
       console.log('arts:', arts)
console.log('selectedIndex:', selectedIndex)
console.log('selected:', selected)
  return (
   <>
    <div className={`${componentWidth}  flex flex-wrap gap-12.5 md:gap-0 content-end justify-center`}>
      <div className='w-full flex  justify-center md:justify-start items-center md:w-1/2'>
        <SelectedImage src={urlFor(selected.image).url()} alt={selected.title}/>
      </div>
      <SelectImageInfo title={selected.title} artists={selected.artists} desc={selected.description}/>
    </div>
    <SelectControl arts={arts}/>
   </>
  )
}
