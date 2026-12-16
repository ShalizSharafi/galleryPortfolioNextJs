import AboutDetails from '@/components/ui/utilities/AboutDetails'
import React from 'react'

export default function AboutBottom() {
  const currentExhibitions = ['Petroglyphs at National Institute of Art']
  const press = ['Featured in Format Magazine','Featured in Photo Journal','Featured in Sense Magazine','Featured in Photography Journal']
  const curriculumVitae = ['Born 1975, Vancouver, Canada','Lives and works in Toronto, Canada']
  const education = []
  const exhibitions = []
  const collections = ['Art Gallery of Ontario, Toronto, Canada','Museum für Moderne Kunst, Frankfurt','Dallas Art Museum Collection, Dallas, USA','Foam Photography Museum Collection, Amsterdam, Netherlands']

  return (
    <div className='w-full flex flex-wrap px-10 lg:px-0 lg:w-5/6 gap-10 lg:gap-0'>
      <div className='w-full flex-wrap lg:w-[320px] flex border gap-5  content-start'>
        <AboutDetails detailTopic='current Exhibitions' AboutDetails={currentExhibitions}/>
        <AboutDetails detailTopic='press' AboutDetails={press}/>
      </div>
      <div className='w-full gap-5 flex-wrap lg:w-[calc(100%-320px)] flex border content-start'>
        <AboutDetails detailTopic='curriculum Vitae' AboutDetails={curriculumVitae}/>
        <AboutDetails detailTopic='education' AboutDetails={education}/>
        <AboutDetails detailTopic='exhibitions' AboutDetails={exhibitions}/>
        <AboutDetails detailTopic='collections' AboutDetails={collections}/>
      </div>
    </div>
  )
}
