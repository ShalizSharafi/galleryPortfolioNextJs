import React from 'react'
import AboutTop from '../AboutTop/AboutTop'
import AboutBottom from '../AboutBottom/AboutBottom'

export default function AboutLayout() {
  return (
    <section className='w-full flex-wrap mt-32 sm:mt-14 gap-15 flex justify-center px-10 lg:px-0'>
      <AboutTop/>      
      <AboutBottom/>
    </section>
  )
}
