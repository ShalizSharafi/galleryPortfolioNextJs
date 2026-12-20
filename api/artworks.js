import { client } from "@/sanity/lib/client"

const query = `*[
  _type == "artwork" &&
  references(
    *[
      _type == "project" &&
      slug.current == $project
    ]._id
  )
]{
  title,
  description,
  image,
  artists[]->{
    name,
    slug
  }
}`

export async function artworkFetch(project){
       return client.fetch(query,{project})

}