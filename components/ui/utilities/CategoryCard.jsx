import React from 'react'
import Link from 'next/link'
export default function CategoryCard() {
       const categories = [{lable:'a',title:'lorem4'},{lable:'b',title:'lorem4'},{lable:'c',title:'lorem4'}]
       return(
              <div className='w-3/4 justify-center px-10 lg:px-16 border gap-20 flex flex-wrap'>
                     {categories.map((cat,i)=>{
                            return(
                                   <div key={i} className='w-1/2 lg:w-1/4 grow h-30 border flex flex-wrap *:flex *:items-center *:justify-center *:border *:w-full'>
                                          <span>{cat.lable}</span>
                                          <h2>{cat.title}</h2>
                                          <Link href={`#`}>view work</Link>
                                   </div>
                            )
                     })}
              </div>
       )
}
