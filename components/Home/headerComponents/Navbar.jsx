
import Link from 'next/link'
import React from 'react'
import { PiInstagramLogo, PiLinkedinLogo, PiFacebookLogo } from 'react-icons/pi'
export default function Navbar() {
  const navItems = ['Home', 'About', 'Represented Artists', 'Contact', 'Projects']
  const socials = [PiInstagramLogo,PiLinkedinLogo,PiFacebookLogo]
  return (
    <nav className={`hidden lg:flex w-1/2 h-full  items-center `}>
      {/* ////naviagtoion items */}
      <ul className='h-full pr-5  gap-5 flex lg:w-4/5 items-center justify-end'>
    {navItems.map((item, index) => (
      <li className='group' key={index} >
        <Link className=' w-full text-[14px] text-brandBlack group-hover:text-hovertext  duration-400 font-normal'  href={
  item === 'Home'
    ? '/'
    : `/${item.toLowerCase().replaceAll(' ', '-')}`
}>
        {item}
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
        <Icon className='text-hovertext text-[19px] hover:text-brandBlack duration-400'/>
        </Link>
      </li>
      )
    })}
    </ul>
    </nav>
     
  )
}
