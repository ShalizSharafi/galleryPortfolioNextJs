import React from 'react'
import AboutTop from '../AboutTop/AboutTop'
import AboutBottom from '../AboutBottom/AboutBottom'

export default function AboutLayout() {
  return (
    <section className='w-full flex-wrap  gap-15 flex justify-center '>
      <AboutTop/>      
      <AboutBottom/>
    </section>
  )
}
// mt-32 sm:mt-14