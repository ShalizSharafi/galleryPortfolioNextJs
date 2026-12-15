'use client'
import useEmblaCarousel from 'embla-carousel-react'
import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Slider() {
       const [emblaRef, emblaApi] = useEmblaCarousel() //emblaref connects embla to the viewport//emblaApi lets sus control the slider programmatically

       const[currentSlider,setCurrentSlider] = useState(1) /// finsing which slide we're at
       let images =['/slider/000000.JPG','/slider/000010.png','/slider/000020.webp',]

       

       useEffect(()=>{
              if(!emblaApi) return
              const updateSlide = ()=> {setCurrentSlider(emblaApi.selectedScrollSnap() + 1)}

              emblaApi.on('select',updateSlide)
              return ()=> emblaApi.off('select',updateSlide)
       },[emblaApi])

  return (
     <div className='w-full border-b justify-center flex flex-wrap gap-5 '>
       <div className="overflow-hidden  w-[90%] lg:w-3/4" ref={emblaRef}>
      <div className="flex">
        {images.map((image, index) => (
          <div className="flex-[0_0_100%] h-55 sm:h-87.5 md:h-96 lg:h-125 min-w-0" key={index}>
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
    <div className='w-[90%] lg:w-3/4 flex items-center justify-between'>
        <button className='cursor-pointer h-8 w-8 lg:h-12 lg:w-12 flex items-center justify-center ' onClick={()=> emblaApi?.scrollPrev()}>
              <ChevronLeft stroke='#424244' strokeWidth={1}   className='w-full h-full'/>
        </button>

        <span className='text-[14px] tracking-[0.1px] text-brandBlack'>{currentSlider} / {images.length}</span>
        <button className='cursor-pointer h-8 w-8 lg:h-12 lg:w-12 flex items-center justify-center ' onClick={()=> emblaApi?.scrollNext()}>
              <ChevronRight stroke='#424244' strokeWidth={1}  className='w-full h-full'/>
        </button>
    </div>
     </div>
  )
}
