'use client'
import useEmblaCarousel from 'embla-carousel-react'
import React from 'react'

export default function Slider() {
       const [emblaRef] = useEmblaCarousel() //emblaref connects embla to the viewport
       let images =['/slider/000000.JPG','/slider/000010.png','/slider/000020.webp',]

  return (
     <div className="overflow-hidden border w-[90%] lg:w-3/4" ref={emblaRef}>
      <div className="flex">
        {images.map((image, index) => (
          <div className="flex-[0_0_100%] h-55 md:h-96 lg:h-125 min-w-0" key={index}>
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
