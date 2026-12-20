import React from 'react'

export default function PageDescription({pageDesc,componentWidth}) {
  return (
    <div className={`${componentWidth} md:pr-5 lg:pr-0  mb-10 md:mb-0 flex flex-wrap`}>
      <p className='w-full text-justify text-[14px] text-brandBlack'>{pageDesc}</p>
    </div>
  )
}
