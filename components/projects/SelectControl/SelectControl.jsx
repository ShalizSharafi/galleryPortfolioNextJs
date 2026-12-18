'use client'
import { useArtworkStore } from '@/app/store/artworkStore'
import React from 'react'


export default function SelectControl({arts}) {
  const nextImage = useArtworkStore((state)=>state.nextImage)
  const previousImage = useArtworkStore((state)=>state.previousImage)
  return (
    <div className='w-full justify-between my-10 flex items-center'>
      <button onClick={()=>previousImage(arts.length)}>previous</button>
      <button onClick={()=>nextImage(arts.length)}>next</button>
    </div>
  )
}
