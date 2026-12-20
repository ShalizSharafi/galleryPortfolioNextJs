'use client'
import { motion } from 'motion/react'

import { useArtworkStore } from '@/app/store/artworkStore'
import React from 'react'
import { Masonry } from 'react-plock'
import { urlFor } from '@/sanity/lib/image'
import Image from 'next/image'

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
      // render={(art, index) => (
      //   <img
      //     key={art.id}
      // src={art.image}
      // alt={art.title}
      //     className="w-full h-auto"
      //     onClick={()=>setSelectedIndex(index)}
      //   />
      // )}
      render={(art) => {
  const index = arts.indexOf(art)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Image
        src={urlFor(art.image).width(800).quality(80).url()}
        alt={art.title}
        width={800}
        height={600}
        className="w-full h-auto cursor-pointer"
        onClick={() => {
          console.log('clicked:', art.title, 'index:', index)
          setSelectedIndex(index)
        }}
      />
    </motion.div>
  )
}}
    />
  )
}





// <motion.img
  //   key={art.id ?? index}
  //   src={urlFor(art.image).url()}
  //   alt={art.title}
  //   className="w-full h-auto"
  //   initial={{ opacity: 0, y: 20 }}
  //   whileInView={{ opacity: 1, y: 0 }}
  //   viewport={{ once: true, amount: 0.15 }}
  //   transition={{
  //     duration: 0.7,
  //     delay: (index % 3) * 0.12,
  //     ease: [0.22, 1, 0.36, 1],
  //   }}
  // />