import React from 'react'
import Logo from './Logo'
import Navbar from './Navbar'

export default function Header() {
  return (
    <header className='w-full h-20 border border-black bg-white flex items-center px-2.5 lg:px-10 '>
      <div className={`w-1/2 lg:w-1/6 flex items-center h-full justify-start`}>
        <Logo/>
      </div>
      <Navbar/>
    </header>
  )
}
