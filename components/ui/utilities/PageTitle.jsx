import React from 'react'

export default function PageTitle({pageTitle}) {
  return (
    <div className='w-full flex items-center justify-start mb-10'>
      <h1 className={`text-start font-[CrimsonText] font-bold  capitalize text-brandBlack text-lg lg:text-2xl `}>{pageTitle}</h1>
    </div>
  )
}
