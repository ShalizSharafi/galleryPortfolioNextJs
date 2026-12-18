'use client'

import { useArtworkStore } from '@/app/store/artworkStore'
import React from 'react'
import { Masonry } from 'react-plock'

export default function ImageGrid({arts}) {
 
       const setSelectedIndex = useArtworkStore((state)=>state.setSelectedIndex)

  return (
    <Masonry
      items={arts}
      config={{
        columns: [2,3,3,3],
        gap: [20,20,20,20],
        media:[640,768,1024,1280]
      }}
      render={(art, index) => (
        <img
          key={art.id}
      src={art.image}
      alt={art.title}
          className="w-full h-auto"
          onClick={()=>setSelectedIndex(index)}
        />
      )}
    />
  )
}