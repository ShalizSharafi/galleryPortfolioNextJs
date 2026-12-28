
'use client'

import React from 'react'
import Image from 'next/image'
import SelectImageInfo from './SelectImageInfo'
import { useArtworkStore } from '@/app/store/artworkStore'
import SelectedImage from './SelectedImage'
import SelectControl from '../SelectControl/SelectControl'
import { urlFor } from '@/sanity/lib/image'
import { Masonry } from 'react-plock'
import { motion } from 'motion/react'


export default function SelectedImageComponent({ componentWidth, arts,  selectedArtworkRef }) {
  const selectedIndex = useArtworkStore((state) => state.selectedIndex)
  const selected = arts[selectedIndex]
  
const isPack = selected?.children?.length > 0
const aspectRatio = selected?.image?.asset?.metadata?.dimensions?.aspectRatio
const isWidePack = isPack && aspectRatio > 1.5
const isWide = aspectRatio > 1.1
const isSquaredPack = isPack && (aspectRatio >= 0.9 && aspectRatio <= 1.1)


const selectedPackImage = useArtworkStore((state)=>state.selectedPackImage)
const setSelectedPackImage = useArtworkStore((state)=>state.setSelectedPackImage)

const displayedImage = selectedPackImage || selected
//either the pack thumbnail image or the normal selected picture


  return (
    <>
      <div ref={selectedArtworkRef}
        className={`${componentWidth} scroll-mt-40 flex flex-wrap gap-8 md:gap-0 content-end items-end justify-center`}
      >
        <div className={`w-full  flex justify-center md:justify-end  ${isWide && !isPack ? 'items-end' : 'items-center'} ${isWidePack ?'md:w-full': isPack ? 'lg:w-2/3' : 'md:w-1/2'}`}>

          {isPack? (
            
            // the children pack
            <div className={`w-full  flex flex-wrap gap-5 lg:gap-0 items-center justify-center `}>
              {/* Children */}
              <div className={`w-3/4 sm:w-2/3  ${isWidePack || isSquaredPack ? ' sm:order-1 md:order-0 md:w-1/3' : 'md:w-1/2'}  md:pr-0 lg:pr-5`}>
  <Masonry
    items={[selected, ...selected.children]}
    config={{
      columns: [2, 2, 2, 2],
      gap: [20, 20, 20, 20],
      media: [640, 768, 1024, 1280],
    }}
    render={(child,index) => (
      <motion.div initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: (index % 3) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}>
         <Image
        src={urlFor(child.image).width(300).url()}
        alt={child.title}
        width={300}
        height={300}
        onClick={() => setSelectedPackImage(child)}
        className="w-full h-auto object-contain cursor-pointer"
      />
      </motion.div>
      
    )}
  />
</div>

                {/* thumbnail */}
              <div className={`w-full  flex items-center justify-center lg:justify-start md:w-1/2 ${isWidePack ? ' sm:w-fit sm:order-0 md:order-1' :''}`}>
                <SelectedImage arts={arts}
                src={urlFor(displayedImage.image).url()}
                alt={displayedImage.title}
              />
              </div>
            </div>

          ) : (

            // normal
            <SelectedImage
              arts={arts}
              src={urlFor(selected.image).url()}
              alt={selected.title}
            />

          )}

        </div>

        <SelectImageInfo
        arts={arts}
          title={selected.title}
          artists={selected.artists}
          desc={selected.description}
        />
      </div>

      <SelectControl arts={arts} />
    </>
  )
}
