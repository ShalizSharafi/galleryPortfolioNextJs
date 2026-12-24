'use client'

import { motion } from 'motion/react'
import { useArtworkStore } from '@/app/store/artworkStore'
import React, { useEffect, useRef, useState } from 'react'
import { Masonry } from 'react-plock'
import { urlFor } from '@/sanity/lib/image'
import Image from 'next/image'
import { LoaderCircle } from 'lucide-react'

export default function ImageGrid({ arts }) {
  const setSelectedIndex = useArtworkStore(
    (state) => state.setSelectedIndex
  )

  const [visibleCount, setVisibleCount] = useState(15)
  const [loading,setLoading] = useState(true)

  const visibleArts = arts.slice(0, visibleCount)

  const observerTarget = useRef(null)

  useEffect(() => {
    const target = observerTarget.current

    if (!target || visibleCount >= arts.length) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoading(true)
          
          setTimeout(() => {
            setVisibleCount((curren)=>{
              return Math.min(curren + 15, arts.length)
            })
            setLoading(false)
          }, 1500);
        }
      },
      { rootMargin: '300px' }
    )

    observer.observe(target)

    return () => observer.disconnect()
  }, [visibleCount, arts.length])

  return (
    <>
      <Masonry
        items={visibleArts}
        config={{
          columns: [2, 3, 3, 3],
          gap: [20, 20, 20, 20],
          media: [640, 768, 1024, 1280],
        }}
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
                className="w-full h-auto cursor-pointer "
                onClick={() => {
                  console.log(
                    'clicked:',
                    art.title,
                    'index:',
                    index
                  )
                  setSelectedIndex(index)
                }}
              />
            </motion.div>
          )
        }}
      />

      {visibleCount < arts.length && (
          <div
    ref={observerTarget}
    className="w-full h-20 flex items-center justify-center"
  >
    {loading && (
      <LoaderCircle
        size={24}
        strokeWidth={1.5}
        className="animate-spin"
      />
    )}
  </div>
        
      )}
    </>
  )
}