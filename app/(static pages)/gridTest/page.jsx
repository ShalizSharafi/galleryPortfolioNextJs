import React from 'react'
import ProjectLayout from '@/components/projects/projectsLayout/ProjectLayout'
import { arts } from '@/app/temp/art'

export default function page() {
  return (
       <section className='border mt-32'>
       <ProjectLayout arts={arts}/>
       </section>
  )
}
