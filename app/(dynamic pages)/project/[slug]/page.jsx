import { artworkFetch } from '@/api/artworks'
import { projectFetch } from '@/api/project'
import ProjectLayout from '@/components/projects/projectsLayout/ProjectLayout'
import { connection } from 'next/server'
import React, { Suspense } from 'react'

export async function Projects({params}) {
  await connection()
  const {slug} = await params
  const artworks = await artworkFetch(slug)
  const project = await projectFetch(slug)
  console.log(
  artworks.map((art) => ({
    title: art.title,
    children: art.children,
  }))
)
  
  return (
    <ProjectLayout projectDesc={project.description}  arts={artworks} pageTitle={slug.toLowerCase().replaceAll('-', ' ')} projectDate={project.date} ProjectLocation={project.place}/>
  )
}

export default function page({params}) {
  return (
   <Suspense fallback={<p>....loading</p>}>
    <Projects params={params}/>
   </Suspense>
  )
}

// work on the fallback later