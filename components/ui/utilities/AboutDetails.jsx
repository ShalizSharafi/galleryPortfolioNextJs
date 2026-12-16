import React from 'react'

export default function AboutDetails({detailTopic,AboutDetails}) {
  return (
    <>
    <h3 className='w-full flex text-red-600'>{detailTopic}</h3>
    <ul className='w-full gap-2.5 flex flex-wrap *:border'>
       {AboutDetails.map((val,index)=>{
              return(
                     <li className='w-full' key={index}>
                            {val}
                     </li>
              )
       })}
    </ul>
    </>
  )
}
