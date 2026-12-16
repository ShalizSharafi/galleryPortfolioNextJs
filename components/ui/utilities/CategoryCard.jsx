import React from 'react'
import Link from 'next/link'
export default function CategoryCard() {
       const categories = [{lable:'a',title:'title'},{lable:'b',title:'title'},{lable:'c',title:'title'}]
       return(
              <div className='w-3/4 justify-center px-10 lg:px-16  gap-20 flex flex-wrap '>
                     {categories.map((cat,i)=>{
                            return(
                                   <div key={i} className='w-1/2 lg:w-1/4 grow   flex flex-wrap *:flex *:items-center *:justify-center  *:w-full'>
                                          <span>{cat.lable}</span>
                                          <h2 className='text-[36px] lg:text-[48px] font-[CrimsonText] capitalize text-brandBlack'>{cat.title}</h2>
                                         <span>
                                           <Link className='w-fit border px-8 py-2.5 capitalize hover:bg-brandBlack/20 duration-400 text-[14px]' href={`#`}>view work</Link>
                                         </span>
                                   </div>
                            )
                     })}
              </div>
       )
}
