
import Link from 'next/link'
import React from 'react'
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa'
export default function Navbar() {
  const labels = ['Home', 'About', 'Exhibitions', 'Contact']
  const socials = [FaInstagram,FaLinkedin,FaFacebook]
  return (
    <nav className={`flex w-1/2 h-full  items-center `}>
      {/* ////naviagtoion items */}
      <ul className='h-full pr-5 hidden gap-5 lg:flex lg:w-4/5 items-center justify-end'>
    {labels.map((label, index) => (
      <li className='group' key={index} >
        <Link className=' w-full text-[14px] text-brandBlack group-hover:text-hovertext  duration-400 font-normal'  href={label === 'Home' ? '/' : `/${label.toLowerCase()}` }>
        {label}
        </Link>
      </li>
    ))}
      </ul>

    {/* ////socials */}
    <ul className='h-full hidden gap-5 lg:flex lg:w-1/5 items-center justify-end'>
    {socials.map((val, index) => {
      const Icon = val
      return(
        <li key={index} >
        <Link className='w-full'  href={`#`}>
        <Icon className='text-hovertext'/>
        </Link>
      </li>
      )
    })}
    </ul>
    </nav>
     
  )
}
