import React from 'react'

export default function AboutDetails({detailTopic,AboutDetails}) {
  return (
    <div className='w-full content-start md:w-1/2 lg:w-full flex flex-wrap gap-8 '>
    <div className='w-full flex  '>
       <h3 className={`w-full font-bold capitalize flex   ${detailTopic === 'curriculum Vitae'  ? 'font-[CrimsonText] text-biographyTitle text-2xl' :'text-[14px]'}`}>{detailTopic}</h3>
    </div>
    <ul className={`w-full   flex flex-wrap ${detailTopic === 'education'  || detailTopic ===  'Professional Experience (Selected)' ? 'gap-8' : 'gap-1'}`}>
      {
       AboutDetails.map((val,index)=>{
              return(
                     <li key={index} className={`w-full  duration-400 text-[14px] ${detailTopic === 'press' ? 'text-hovertext cursor-pointer hover:underline  list-disc list-inside marker:text-brandBlack' :''}`}>
                            {typeof val === 'object' ? Object.values(val).map((item,i)=>(
                                   <ul key={i} className='w-full flex flex-wrap  *:flex *:w-full *:text-start *:items-center *:justify-start'>
                                   <li className='pr-5 '>
                                         {item}
                                   </li>
                                   </ul>
                            )) :val}
                     </li>
              )
       })
      }
    </ul>
    </div>
  )
}


{/* <li className={`} key={index}>
                            {val}
                     </li> */}