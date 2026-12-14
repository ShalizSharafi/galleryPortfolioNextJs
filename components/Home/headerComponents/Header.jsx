import React from 'react'
import Logo from './Logo'
import Navbar from './Navbar'

export default function Header() {
  return (
    <header className='w-full h-20 border-b bg-white flex items-center justify-between px-2.5 lg:px-10 '>
      <div className={`w-1/2  flex items-center h-full justify-start`}>
        <Logo/>
      </div>
      <Navbar/>
    </header>
  )
}
