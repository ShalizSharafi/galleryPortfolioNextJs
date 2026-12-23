import React from 'react'

export default function ProjectDescription({projectDesc,componentWidth}) {
  return (
    <div className={`${componentWidth} mb-10 md:pr-5 lg:mb-0 flex flex-wrap`}>
      <p className='w-full text-justify text-[14px] text-brandBlack'>{projectDesc}</p>
    </div>
  )
}
