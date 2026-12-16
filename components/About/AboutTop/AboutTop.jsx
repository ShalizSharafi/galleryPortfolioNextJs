import React from 'react'
import AboutImage from './AboutImage'
import AboutBiography from './AboutBiography'

export default function AboutTop() {
  return (
    <div className='w-full flex  flex-wrap px-10 lg:px-0 lg:w-3/4 gap-10 lg:gap-0 '>
       <div className='w-full lg:w-1/3 flex items-center justify-center'>
              <AboutImage/>
       </div>
       <div className='w-full lg:pl-10  lg:w-2/3 flex flex-wrap content-start justify-start'>
       <AboutBiography/>
       </div>
    </div>
  )
}
