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
  order
}`

export async function artworkFetch(project){
       return client.fetch(query,{project})

}