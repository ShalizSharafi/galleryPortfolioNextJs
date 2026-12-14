
import Link from 'next/link'
import React from 'react'
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa'
export default function Navbar() {
  const labels = ['Home', 'About', 'Exhibitions', 'Contact']
  const socials = [FaInstagram,FaLinkedin,FaFacebook]
  return (
    <nav className={`flex w-1/2 h-full lg:w-5/6 items-center *:border `}>
      {/* ////naviagtoion items */}
      <ul className='h-full  hidden gap-2.5 lg:flex lg:w-4/5 items-center justify-end'>
    {labels.map((label, index) => (
      <li className='group' key={index} >
        <Link className=' w-full text-black group-hover:text-red-500  duration-400'  href={`#${label.toLowerCase()}`}>
        {label}
        </Link>
      </li>
    ))}
      </ul>

    {/* ////socials */}
    <ul className='h-full  hidden gap-2.5 lg:flex lg:w-1/5 items-center justify-start'>
    {socials.map((val, index) => {
      const Icon = val
      return(
        <li className='border' key={index} >
        <Link className='w-full'  href={`#`}>
        <Icon/>
        </Link>
      </li>
      )
    })}
    </ul>
    </nav>
     
  )
}
