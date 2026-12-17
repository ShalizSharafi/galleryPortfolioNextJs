import AboutDetails from '@/components/ui/utilities/AboutDetails'
import React from 'react'

export default function AboutBottom() {
  const currentExhibitions = ['Petroglyphs at National Institute of Art']
  const press = ['Featured in Format Magazine','Featured in Photo Journal','Featured in Sense Magazine','Featured in Photography Journal']
  const curriculumVitae = ['Born 1975, Vancouver, Canada','Lives and works in Toronto, Canada']
  const education = [
  {
    year: '2020',
    school: 'University of ...'
  },
  {
    year: '2024',
    school: 'University of ...'
  }
]
  const exhibitions = []
  const collections = ['Art Gallery of Ontario, Toronto, Canada','Museum für Moderne Kunst, Frankfurt','Dallas Art Museum Collection, Dallas, USA','Foam Photography Museum Collection, Amsterdam, Netherlands']

  return (
    <div className='w-full flex flex-wrap gap-20 lg:gap-0 lg:w-5/6 '>
      <div className='w-full flex-wrap lg:w-[320px] flex  content-start gap-5 md:gap-0 lg:gap-5'>
        <AboutDetails detailTopic='current Exhibitions' AboutDetails={currentExhibitions}/>
        <AboutDetails detailTopic='press' AboutDetails={press}/>
      </div>
      <div className='w-full lg:pl-8 flex-wrap lg:w-[calc(100%-320px)] flex  content-start gap-10 md:gap-0 lg:gap-10 '>
        <AboutDetails detailTopic='curriculum Vitae' AboutDetails={curriculumVitae}/>
        <AboutDetails detailTopic='education' AboutDetails={education}/>
        <AboutDetails detailTopic='exhibitions' AboutDetails={exhibitions}/>
        <AboutDetails detailTopic='collections' AboutDetails={collections}/>
      </div>
    </div>
  )
}
