'use client'
import { Sheet, SheetContent, SheetTrigger,SheetClose } from '@/components/ui/sheet'
import React from 'react'
import { Menu } from 'lucide-react'
import { X } from 'lucide-react'

export default function MobileNavbar() {

  return (
    <Sheet>
       <SheetTrigger asChild>
               {/* //Whatever is inside sheettrigger, clicking it will open the Sheet/menu. */}
              <Menu stroke='#424244'/>
       </SheetTrigger>

       <SheetContent className={`w-full flex flex-wrap fixed h-full top-0 left-0 bg-white z-101`}>
       <SheetClose className='w-full flex items-center justify-end' asChild>
       {/* <X stroke='#424244'/> */}
       </SheetClose>
       <nav>

       </nav>
       </SheetContent>
    </Sheet>
  )
}
