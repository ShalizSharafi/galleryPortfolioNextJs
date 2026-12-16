import React from 'react'
import ClickableLinks from './ClickableLinks'
export default function ProjectNavigation() {
       const projectsTitles = [{lable:'Recent Exhibition',title:'not yet human not longer a puppet'},{lable:'Recent Exhibition',title:'HAM'},{lable:'Recent Exhibition',title:'The 180 degrees of conscious'}]
       return(
              <div className='w-3/4 justify-center px-10 lg:px-16  gap-20 flex flex-wrap '>
                     {projectsTitles.map((p,i)=>{
                            return(
                                   <div key={i} className='w-1/2 lg:w-1/4 grow   flex flex-wrap *:flex gap-5 *:items-center *:justify-center  *:w-full'>
                                          <span>{p.lable}</span>
                                          <h4 className='text-[20px] lg:text-[26px] text-center font-bold font-[CrimsonText] capitalize text-brandBlack'>{p.title}</h4>
                                         <ClickableLinks linkName='view work'/>
                                   </div>
                            )
                     })}
              </div>
       )
}
