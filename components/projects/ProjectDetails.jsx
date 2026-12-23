import React from 'react'

export default function ProjectDetails({projectDate,ProjectLocation}) {
  return (
    <div className='w-full mb-10 *:w-full flex flex-wrap'>
      <h3>At {projectDate}</h3>
      <h4>{ProjectLocation}</h4>
    </div>
  )
}
