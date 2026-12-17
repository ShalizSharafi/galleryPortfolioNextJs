'use client'
import React, { useEffect, useState } from 'react'
import Logo from './Logo'
import Navbar from './Navbar'
import MobileNavbar from './MobileNavbar'

export default function Header() {
  const [scrolled,setScroll] =useState(false)

  useEffect(()=>{
    const handleScroll = ()=>setScroll(scrollY > 50)
    addEventListener('scroll',handleScroll)
    return () => removeEventListener('scroll',handleScroll)
  },[])
  return (
    <header className='w-full  h-24 lg:h-32 fixed top-0 z-100  left-0 bg-white flex items-center justify-between px-2.5 lg:px-10 '>
      <div className={`w-1/2 flex items-center h-full justify-start`}>
        <Logo/>
      </div>
      <Navbar/>
      <div className='flex h-full lg:hidden w-1/2 items-center justify-end'>
        <MobileNavbar/>
      </div>
    </header>
  )
}
