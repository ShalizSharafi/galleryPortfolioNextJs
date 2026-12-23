import React from 'react'

export default function ProjectDetails({projectDate,ProjectLocation}) {
  return (
    <div className='w-full flex flex-wrap border *:border'>
      <h3>At{projectDate}</h3>
      <h4>{ProjectLocation}</h4>
    </div>
  )
}
