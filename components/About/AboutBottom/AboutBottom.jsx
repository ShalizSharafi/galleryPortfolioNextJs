import AboutDetails from '@/components/ui/utilities/AboutDetails'
import React from 'react'

export default function AboutBottom() {
  const currentExhibitions = ['-']
  const press = ['-']

  const curriculumVitae = ['Born 1989, Tehran, Iran','Email: kamandvisions@gmail.com']
  const education = [
  {
    license: 'M.A. in Illustration',
    university: 'University of Art and Architecture, Tehran, Iran ',
    year: '2013–2015',
  },
  {
    license: 'B.A. in Visual Communication (Graphic Design)',
    university: 'Nabi Akram University, Tabriz, Iran',
    year: '2008-2013',
  }
]
  const selected = [
    {role:'Curator',title:'Not Yet Human / No Longer a Puppet',location:'E1 Art Gallery',date:'2025'},

    {role:'Curator',title:'HAM',location:'Sharif Art Gallery',date:'October 2024'},

    {role:'Curator',title:'The 180 Degrees of Conscious',location:'Sharif Art Gallery',date:'2022'},

    {role:'Executive Manager',title:'Exhibition of Isidro Ferrer',location:'Lajevardi Foundation',date:'2016 (6 Months)'},

    {role:"Executive Manager & Children’s Art Instructor Photographer & Child Facilitator" ,title:'',location:'3Squares Children’s Art Studio',date:'2016-2018'},

    {role:"Graphic Designer" ,title:'',location:'Flash Advertising Agency',date:'2014-2015'},

  ]
  const certifications = ['Teacher Training Program on Autism','Dooste Autism Institute, 2021']

  const fields =['Curatorial practice (research-based and cross-culturalprojects)','Outsider art studies','Narrative installation & visual research','Child art facilitation & visual storytelling']
  const skills = ['Curatorial research & writing','Exhibition development','Art direction','Conceptual frameworks & project design','Adobe Photoshop / Illustrator / InDesignt']
  const languages = ['Persian (native)','English (working proficiency)']

  return (
    <div className='w-full flex flex-wrap gap-20  lg:gap-0 '>
      <div className='w-full flex-wrap lg:w-[320px] flex  content-start gap-5 md:gap-0 lg:gap-5 order-1 lg:order-0'>
        {/* <AboutDetails detailTopic='current Exhibitions' AboutDetails={currentExhibitions}/>
        <AboutDetails detailTopic='press' AboutDetails={press}/> */}
      </div>
      <div className='w-full lg:pl-8 flex-wrap lg:w-[calc(100%-320px)] flex  content-start gap-10 md:gap-0 md:*:pb-10 lg:*:pb-0 lg:gap-10 order-0 lg:order-1'>
        <AboutDetails detailTopic='curriculum Vitae' AboutDetails={curriculumVitae}/>
        <AboutDetails detailTopic='education' AboutDetails={education}/>
        {/* <AboutDetails detailTopic='Professional Experience (Selected)' AboutDetails={selected}/> */}
        {/* <AboutDetails detailTopic='Training & Certifications' AboutDetails={certifications}/> */}
        {/* <AboutDetails detailTopic='Fields of Work' AboutDetails={fields}/> */}
        {/* <AboutDetails detailTopic='Languages' AboutDetails={languages}/> */}
        {/* <AboutDetails detailTopic='Skills' AboutDetails={skills}/> */}
      </div>
    </div>
  )
}
