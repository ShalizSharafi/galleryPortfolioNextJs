import React from 'react'
import AboutTop from '../AboutTop/AboutTop'
import AboutBottom from '../AboutBottom/AboutBottom'

export default function AboutLayout() {
  return (
    <section className='w-full flex-wrap border mt-20 gap-20 flex justify-center '>
      <AboutTop/>      
      <AboutBottom/>
    </section>
  )
}
