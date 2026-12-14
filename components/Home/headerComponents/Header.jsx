import React from 'react'
import Logo from './Logo'

export default function Header() {
  return (
    <header className='w-full h-20 border border-black bg-white flex items-center p-2.5 lg:p-10 *:border *:border-black'>
      <div className={`w-1/2 lg:w-1/6 flex items-center justify-start`}>
        <Logo/>
      </div>
      {/* navigation */}
    </header>
  )
}
