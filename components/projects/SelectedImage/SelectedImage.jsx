'use client'
import React from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'motion/react'
import { useArtworkStore } from '@/app/store/artworkStore'


export default function SelectedImage({src,alt,arts}) {

  const selectedIndex = useArtworkStore((state) => state.selectedIndex)
  const selected = arts[selectedIndex]
  
const aspectRatio = selected?.image?.asset?.metadata?.dimensions?.aspectRatio
const isWide = aspectRatio > 1.1
const isNotPacked = selected.children

  return (
    <AnimatePresence mode="wait">
      <motion.figure
        key={src}
        className="flex items-center h-100  justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: 'linear' }}
      >
           <Image loading="eager" src={src} alt={alt} width={300} height={400} className={`w-full h-full  object-contain  ${isWide && !isNotPacked ? 'md:object-cover' :'md:object-contain'}`}/>
      </motion.figure>
    </AnimatePresence>
  )
}

// current src is a Sanity image object, so we'll convert it to a URL before giving it to Next's <Image>. changing the url for sanity with urlFor(src).url(), it doest use the usual way