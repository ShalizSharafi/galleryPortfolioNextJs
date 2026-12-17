import React from 'react'
import AboutImage from './AboutImage'
import AboutBiography from './AboutBiography'

export default function AboutTop() {
  return (
    <div className='w-full flex flex-wrap px-10 lg:px-0 lg:w-5/6 gap-16 lg:gap-0 '>
       <div className='w-full lg:w-[320px] flex items-start justify-center'>
              <AboutImage/>
       </div>
       <div className='w-full lg:pl-8 lg:w-[calc(100%-320px)] flex flex-wrap content-start justify-start'>
       <AboutBiography/>
       </div>
    </div>
  )
}
