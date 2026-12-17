import React from 'react'
import Header from './Home/headerComponents/Header'

export default function AppShell({ children }) {
  return (
      <>
       <Header/>
    <main className='mt-12.5 p-2.5 md:p-5 lg:p-10'>
      {children}
    </main>
{/* //     footer  */}
      </>
  )
}
