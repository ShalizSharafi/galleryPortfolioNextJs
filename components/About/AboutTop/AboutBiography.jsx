import React from 'react'

const biographyStyle = 'text-brandBlack text-[15px] font-normal text-justify'
export default function AboutBiography() {
  return (
    <>
    <div className='w-full  *:w-full flex-wrap flex items-center justify-start '>
       <h2 className='text-2xl font-[CrimsonText] font-normal text-biographyTitle text-start font-bold '>Mehrnoush Kamand</h2>
       <h3 className='text-xl font-[CrimsonText] font-normal text-biographyTitle text-start '>Independent Curator & Researcher</h3>
    </div>
     <div className='w-full  flex items-center justify-start '>
       
    </div>
    <div className='w-full mt-5 flex flex-wrap gap-5 *:w-full'>
      <h3 className='text-xl font-[CrimsonText] font-normal text-biographyTitle text-start '>My Curatorial Vision</h3>
    <p className={biographyStyle}>My curatorial practice is rooted in creating spaces where imagination becomes an active, transforma-
tive force—one that challenges fixed structures and opens new ways of seeing.I am drawn to projects
that explore the tension between personal narratives and collective memory, between inner desire
and external order. </p>
    <p className={biographyStyle}>In my exhibitions, I work across generations and disciplines, often bringing together artists whose
works resist conventional definitions of art and instead speak in raw, unfiltered voices. I seek to
dissolve the boundaries imposed by institutional norms, allowing audiences to encounter art in its
most immediate and vulnerable forms.</p>
    <p className={biographyStyle}>
       From the unmediated expressions of outsider artists to multi-generational explorations of human
imagination, and to critical re-readings of cultural archetypes like Pinocchio, my projects invite view-
ers into a dialogue—one that embraces uncertainty, nurtures curiosity, and keeps the space for becom-
ing open.
    </p>
    </div>
    </>
  )
}
