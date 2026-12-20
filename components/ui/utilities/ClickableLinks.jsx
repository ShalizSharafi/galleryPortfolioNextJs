import React from 'react'
import Link from 'next/link'

export default function ClickableLinks({linkName,href}) {
  return (
    <button>
       <Link className='w-fit border-[0.25px] px-8 py-2.5 capitalize hover:bg-brandBlack/20 duration-400 text-[14px]' href={href}>{linkName}</Link>
   </button>
  )
}
