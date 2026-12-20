'use client'
import { useArtworkStore } from '@/app/store/artworkStore'
import React from 'react'
import { After } from '@/components/ui/utilities/After'


export default function SelectControl({arts}) {
  const nextImage = useArtworkStore((state)=>state.nextImage)
  const previousImage = useArtworkStore((state)=>state.previousImage)
  return (
    <div className='w-full justify-between my-10 flex items-center'>
      <button className={`relative  text-xs text-controls duration-400 after:left-[-10%]  capitalize   after:w-[120%] cursor-pointer ${After}`} onClick={()=>previousImage(arts.length)}>previous</button>
      <button className={`relative  text-xs text-controls duration-400 after:left-[-10%]  capitalize   after:w-[120%] cursor-pointer ${After}`} onClick={()=>nextImage(arts.length)}>next</button>
    </div>
  )
}
