import React from 'react'

export default function AboutDetails({detailTopic,AboutDetails}) {
  return (
    <>
    <div className='w-full flex border mb-8'>
       <h3 className={`w-full font-bold capitalize flex   ${detailTopic === 'curriculum Vitae' ? 'font-[CrimsonText] text-biographyTitle text-2xl' :'text-[14px]'}`}>{detailTopic}</h3>
    </div>
    <ul className='w-full flex flex-wrap *:border'>
       {AboutDetails.map((val,index)=>{
              return(
                     <li className={`w-full duration-400 text-[14px] ${detailTopic === 'press' ? 'text-hovertext cursor-pointer hover:underline  list-disc ' :''}`} key={index}>
                            {val}
                     </li>
              )
       })}
    </ul>
    </>
  )
}
