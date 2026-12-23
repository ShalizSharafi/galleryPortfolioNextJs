import React from 'react'

export default function SelectImageInfo({title,desc,artists=[]}) {
  return (
    <div className='w-full md:w-1/2 flex flex-wrap content-end *:w-full *:flex *:items-center  gap-5 md:gap-7.5 md:pl-10'>
     <h3 className=' font-[CrimsonText] flex items-center justify-center capitalize md:text-start text-brandBlack md:justify-start w-full  text-[24px]'>{title}</h3>
     <div className='w-full flex flex-wrap gap-1 *:text-[14px] *:text-brandBlack *:w-full *:flex  *:justify-start *:md:justify-start'>
      {artists.map((val)=>{
        return(
          <p className='font-bold text-justify ' key={val.slug.current}>{val.name}</p>
        )
      })}
      <p>{desc}</p>
     </div>
    </div>
  )
}
