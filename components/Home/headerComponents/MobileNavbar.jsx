'use client'
import { Sheet, SheetContent, SheetTrigger,SheetClose } from '@/components/ui/sheet'
import React from 'react'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { PiInstagramLogo, PiLinkedinLogo, PiFacebookLogo } from 'react-icons/pi'

export default function MobileNavbar() {
       const navItems = ['Home','About','Represented Artists','Contact']
       const socials = [PiInstagramLogo,PiLinkedinLogo,PiFacebookLogo]
  return (
    <Sheet>
       <SheetTrigger  render={<button className="cursor-pointer" />}>
               {/* //Whatever is inside sheettrigger, clicking it will open the Sheet/menu. */}
              <Menu stroke='#424244'/>
       </SheetTrigger>

       <SheetContent className={`w-full!  flex lg:hidden flex-wrap fixed h-full top-0 left-0 bg-white z-101`}>

       <nav className='w-full flex-wrap gap-5  flex p-5 mt-20 '>
       <ul className='w-full  flex flex-wrap gap-5 '>
       {navItems.map((val,index)=>{
              return(
                     <li className='w-full flex items-center justify-center' key={index}>
                            <SheetClose render={<Link href={val === 'Home' ? '/' : `/${val.toLocaleLowerCase().replaceAll(' ','-')}`} className='text-brandBlack hover:text-hovertext font-normal text-[15px] duartion-400'>{val}</Link>}/>
                     </li>
              )
       })}
       </ul>

       <ul className='w-full flex flex-wrap   gap-5'>
              {socials.map((val,index)=>{
                     const Icon = val
                     return(
                            <li key={index} className='w-full flex items-center justify-center'>
                                   <SheetClose render={<Link href={`#`}>
                                    <Icon className='text-hovertext text-[19px] hover:text-brandBlack duration-400'/>
                                   </Link>}/>
                            </li>
                     )
              })}
       </ul>
       </nav>
       </SheetContent>
    </Sheet>
  )
}

/////wrapping links inside sheetclose so the navbar will automatically clse when click on an item inside the navabr. chadcn ui impacts/
///chaning the style of the sheet, go inside sheet.jsx and change the style of sheetcomponent