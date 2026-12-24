import { client } from "@/sanity/lib/client"

const query = `*[
  _type == "artwork" &&
  references(
    *[
      _type == "project" &&
      slug.current == $project
    ]._id
  )
] | order(order asc) {
  title,
  description,
  image,
  artists[]->{
    name,
    slug
  },
  order,
  children[]->{
    title,
    description,
    image,
    artists[]->{
      name,
      slug
    },
    order
  }
}`
////the query gives us children: 
// [
//   {
//     title: "Child 1",
//     image: {...},
//     artists: [...]
//   },
//   {
//     title: "Child 2",
//     image: {...},
//     artists: [...]
//   },
//   {
//     title: "Child 3",
//     image: {...},
//     artists: [...]
//   }
// ]

export async function artworkFetch(project){
       return client.fetch(query,{project})

}