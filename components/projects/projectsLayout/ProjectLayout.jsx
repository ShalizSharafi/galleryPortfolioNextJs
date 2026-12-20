import React from 'react'
import ImageGrid from '../ImageGrid/ImageGrid'
import SelectedImageComponent from '../SelectedImage/SelectedImageComponent'
import PageTitle from '@/components/ui/utilities/PageTitle'
import PageDescription from '@/components/ui/utilities/PageDescription'

export default function ProjectLayout({arts,pageTitle,pageDesc}) {
  return (
    <section className='w-full flex flex-wrap'>
      <PageTitle pageTitle={pageTitle}/>
      <PageDescription componentWidth='w-full' pageDesc={pageDesc}/>
    <SelectedImageComponent arts={arts} componentWidth='w-full'/>
    <ImageGrid arts={arts}/>
    </section>
  )
}
