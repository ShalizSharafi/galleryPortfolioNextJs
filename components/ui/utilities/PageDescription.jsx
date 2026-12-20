import React from 'react'

export default function PageDescription({pageDesc,componentWidth}) {
  return (
    <div className={`${componentWidth}   mb-10 flex flex-wrap`}>
      <p className='w-full lg:w-1/2 text-justify text-[14px] text-brandBlack'>{pageDesc}</p>
    </div>
  )
}
