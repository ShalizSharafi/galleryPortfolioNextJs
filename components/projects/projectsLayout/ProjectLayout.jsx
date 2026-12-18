import React from 'react'
import ImageGrid from '../ImageGrid/ImageGrid'
import SelectedImageComponent from '../SelectedImage/SelectedImageComponent'

export default function ProjectLayout({arts}) {
  return (
    <>
    <SelectedImageComponent arts={arts} componentWidth='w-full'/>
    <ImageGrid arts={arts}/>
    </>
  )
}
