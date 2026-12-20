import React from 'react'
import ImageGrid from '../ImageGrid/ImageGrid'
import SelectedImageComponent from '../SelectedImage/SelectedImageComponent'
import PageTitle from '@/components/ui/utilities/PageTitle'

export default function ProjectLayout({arts,pageTitle}) {
  return (
    <section className='w-full flex flex-wrap'>
      {/* <PageTitle pageTitle={pageTitle}/> */}
    <SelectedImageComponent arts={arts} componentWidth='w-full'/>
    <ImageGrid arts={arts}/>
    </section>
  )
}
