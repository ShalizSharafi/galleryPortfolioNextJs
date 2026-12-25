import React from 'react'
import ClickableLinks from './ClickableLinks'

export default function ProjectNavigation() {
       const projectsTitles = [
              {lable:'Recent Exhibition',title:'not yet human not longer a     puppet', slug: 'not-yet-human-not-longer-a-puppet'},
              {lable:'Recent Exhibition',title:'HAM',  slug: 'ham'},
              {lable:'Recent Exhibition',title:'The 180 degrees of conscious', slug: 'the-180-degrees-of-conscious'}
       ]
       return(
              <div className='w-full justify-around px-20 gap-20 md:gap-0 flex flex-wrap '>
                     {projectsTitles.map((p,i)=>{
                            return(
                                   <div key={i} className='w-1/2 md:w-1/4 grow  flex flex-wrap *:flex gap-2.5 lg:gap-5  *:items-center *:justify-center  *:w-full'>
                                          <span>{p.lable}</span>
                                          <h4 className='text-[16px] md:text-[20px] lg:text-[26px] text-center font-bold font-[CrimsonText] capitalize text-brandBlack'>{p.title}</h4>
                                         <ClickableLinks href={`/project/${p.slug}`} linkName='view work'/>
                                   </div>
                            )
                     })}
              </div>
       )
}
