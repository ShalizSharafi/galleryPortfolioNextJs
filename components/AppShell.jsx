import React from 'react'
import Header from './Home/headerComponents/Header'

export default function AppShell({ children }) {
  return (
      <>
       <Header/>
    <main className='mt-20 h-screen'>
      {children}
    </main>
{/* //     footer  */}
      </>
  )
}
