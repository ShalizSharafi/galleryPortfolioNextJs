import { sliderFetch } from '@/api/slider';
import HomeMain from '@/components/Home/HomeMainLayout/HomeMain';
import React, { Suspense } from 'react'
import { connection } from 'next/server';

export const metadata = {
  title: "Mehrnoush Kamand",
  description: "Home",
};

export  async function Home() {
  await connection()
  const slides = await sliderFetch()
  return (
    <HomeMain images={slides}/>
  )
}


export default function page() {
  return (
   <Suspense fallback={<p>is loading</p>}>
    <Home/>
   </Suspense>
  )
}



// const query = `*[_type == "artwork"]{
//   _id,
//   title,
//   "slug": slug.current,
//   "imageUrl": image.asset->url,
//   "artists": artists[]->{name, "slug": slug.current}
// }`

// async function Artworks() {
//   const artworks = await client.fetch(query)

//   return (
//     <ul>
//       {artworks.map((art) => (
//         <li key={art._id}>
//           <h2>{art.title}</h2>
//           <p>{art.artists.map((a) => a.name).join(', ')}</p>
//           <img src={art.imageUrl} alt={art.title} width={300} />
//         </li>
//       ))}
//     </ul>
//   )
// }

// export default function TestPage() {
//   return (
//     <Suspense fallback={<p>Loading...</p>}>
//       <Artworks />
//     </Suspense>
//   )
// }















// https://www.format.com/website-templates/obscura/
// https://mehrnoushkamand.vercel.app/