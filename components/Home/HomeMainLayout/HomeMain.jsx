import React from 'react'
import Slider from '../homeSlider/Slider'
import CategoryCard from '@/components/ui/utilities/CategoryCard'

export default function HomeMain() {
  return (
    <section className='w-full gap-14 lg:gap-25 flex-wrap mt-20 flex justify-center '>
      <Slider/>
      <div className='w-full pb-10 lg:pb-20 flex justify-center items-center'>
        <CategoryCard/>
      </div>
    </section>
  )
}
