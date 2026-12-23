'use client'
import React from 'react'
import ImageGrid from '../ImageGrid/ImageGrid'
import SelectedImageComponent from '../SelectedImage/SelectedImageComponent'
import PageTitle from '@/components/ui/utilities/PageTitle'
import ProjectDescription from '@/components/ui/utilities/ProjectDescription'
import { useArtworkStore } from '@/app/store/artworkStore'

export default function ProjectLayout({arts,pageTitle,projectDesc}) {
  const selectedIndex = useArtworkStore((state)=>state.selectedIndex)
  return (
    <section className='w-full flex flex-wrap'>
      <PageTitle pageTitle={pageTitle}/>
      {selectedIndex === 0 && <ProjectDescription componentWidth='w-full' projectDesc={projectDesc}/>}
    <SelectedImageComponent arts={arts} componentWidth='w-full'/>
    <ImageGrid arts={arts}/>
    </section>
  )
}
