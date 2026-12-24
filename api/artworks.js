import { client } from "@/sanity/lib/client"

const query = `*[
  _type == "artwork" &&
  references(
    *[
      _type == "project" &&
      slug.current == $project
    ]._id
  ) &&
  !(_id in *[
    _type == "artwork" &&
    defined(children)
  ].children[]._ref)
] | order(order asc) {
  title,
  description,
  image {
    ...,
    asset->{
      _id,
      metadata {
        dimensions {
          width,
          height,
          aspectRatio
        }
      }
    }
  },
  artists[]->{
    name,
    slug
  },
  order,
  children[]->{
    title,
    description,
    image {
      ...,
      asset->{
        _id,
        metadata {
          dimensions {
            width,
            height,
            aspectRatio
          }
        }
      }
    },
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

// !(_id in *[
//   _type == "artwork" &&
//   defined(children)
// ].children[]._ref)

// That means "don't include this artwork in the main result if its ID is referenced as a child by another artwork."

////// the children are not gonna be shown inside the main grid. we are excluding the child elelemts from the main grid

export async function artworkFetch(project){
       return client.fetch(query,{project})

}