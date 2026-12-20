
import React from 'react'
import Slider from '../homeSlider/Slider'
import ProjectNavigation from '@/components/ui/utilities/ProjectNavigation'

export default function HomeMain({images}) {
  return (
    <section className='w-full gap-14 lg:gap-25 flex-wrap  flex justify-center'>
      <Slider images={images}/>
      <div className='w-full pb-10 lg:pb-20 flex justify-center items-center'>
        <ProjectNavigation/>
      </div>
    </section>
  )
}
// mt-20