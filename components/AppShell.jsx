'use client'
import React, { Suspense } from 'react'
import Header from './Home/headerComponents/Header'
import Footer from './footer/Footer'
import { usePathname } from 'next/navigation'

export function AppShellContent({ children }) {
  const pathname = usePathname()
  if(pathname.startsWith('/studio')){
    return children
  }
  return (
      <>
       <Header/>
    <main className='mt-24 w-full max-w-7xl mx-auto  p-2.5 md:p-5 pb-20 lg:p-10  px-10 md:px-12 lg:px-20'>
      {children}
    </main>
    <Footer/>
      </>
  )
}


export default function AppShell({children}) {
  return (
    <Suspense fallback={null}>
      <AppShellContent>{children}</AppShellContent>
    </Suspense>
  )
}



// mt-12.5