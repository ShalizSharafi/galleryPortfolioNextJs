import React from 'react'

export default function PageTitle({pageTitle}) {
  return (
    <div className='w-full flex items-center justify-start mb-8'>
      <h1 className={`text-start font-[CrimsonText] font-bold  capitalize text-brandBlack  text-xl md:text-2xl `}>{pageTitle}</h1>
    </div>
  )
}
