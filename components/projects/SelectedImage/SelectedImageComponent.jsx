// 'use client'
// import React from 'react'
// import SelectImageInfo from './SelectImageInfo'
// import { useArtworkStore } from '@/app/store/artworkStore'
// import SelectedImage from './SelectedImage'
// import SelectControl from '../SelectControl/SelectControl'
// import { urlFor } from '@/sanity/lib/image'
// import Image from 'next/image'

// export default function SelectedImageComponent({componentWidth,arts}) {
//        const selectedIndex = useArtworkStore((state)=>state.selectedIndex)
//        const selected = arts[selectedIndex]
       
//   return (
//    <>
//     <div className={`${componentWidth} border  flex flex-wrap gap-12.5 md:gap-0 content-end justify-center`}>
//       <div className='w-full flex  justify-center md:justify-end  items-center md:w-1/2'>
//         {selected.children ? (
//   <div className='w-full flex border'>
    
//     <div className='w-1/2 grid grid-cols-2 gap-4 border'>
//       {selected.children.map((c, i) => (
//         <Image
//           key={i}
//           src={urlFor(c.image).width(300).url()}
//           alt={c.title}
//           width={300}
//           height={300}
//           className='w-full h-auto'
//         />
//       ))}
//     </div>

   
//       <SelectedImage
//         src={urlFor(selected.image).url()}
//         alt={selected.title}
//       />
 

//   </div>
// ) : (
//   <SelectedImage
//     src={urlFor(selected.image).url()}
//     alt={selected.title}
//   />
// )}

//       </div>
//       <SelectImageInfo title={selected.title} artists={selected.artists} desc={selected.description}/>
//     </div>
//     <SelectControl arts={arts}/>
//    </>
//   )
// }

'use client'

import React from 'react'
import Image from 'next/image'
import SelectImageInfo from './SelectImageInfo'
import { useArtworkStore } from '@/app/store/artworkStore'
import SelectedImage from './SelectedImage'
import SelectControl from '../SelectControl/SelectControl'
import { urlFor } from '@/sanity/lib/image'

export default function SelectedImageComponent({ componentWidth, arts }) {
  const selectedIndex = useArtworkStore((state) => state.selectedIndex)
  const selected = arts[selectedIndex]

  return (
    <>
      <div
        className={`${componentWidth}  flex flex-wrap gap-12.5 md:gap-0 content-end justify-center`}
      >
        <div className={`w-full flex justify-center md:justify-end items-center lg:w-1/2 ${selected.children?.length > 0 ? 'lg:w-2/3  ' :'md:w-1/2'}`}>

          {selected.children?.length > 0 ? (
            
            // the children pack
            <div className='w-full flex *:w-full flex-wrap  items-center justify-center '>
              {/* Children */}
              <div className='w-full md:w-1/3 grid gap-2 *:-red-400 grid-cols-2 border'>
                {selected.children.map((c, i) => (
                  <Image
                    key={i}
                    src={urlFor(c.image).width(300).url()}
                    alt={c.title}
                    width={300}
                    height={300}
                    className='w-full h-auto'
                  />
                  
                ))}
              </div>

                {/* thumbnail */}
              <div className={`w-full md:w-2/3`}>
                <SelectedImage
                src={urlFor(selected.image).url()}
                alt={selected.title}
              />
              </div>
            </div>

          ) : (

            <SelectedImage
              src={urlFor(selected.image).url()}
              alt={selected.title}
            />

          )}

        </div>

        <SelectImageInfo
        arts={arts}
          title={selected.title}
          artists={selected.artists}
          desc={selected.description}
        />
      </div>

      <SelectControl arts={arts} />
    </>
  )
}
