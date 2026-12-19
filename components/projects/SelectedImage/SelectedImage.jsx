import React from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'motion/react'

export default function SelectedImage({src,alt}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={src}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.6, ease: 'linear' }}
      >
           <figure className=' border w-78.75'>
           <Image src={src} alt={alt} width={300} height={400} className='w-full h-auto'/>
          </figure>
      </motion.div>
    </AnimatePresence>
  )
}

