import { client } from "@/sanity/lib/client"

const query = `*[_type == "project" && slug.current == $project][0]{
title,
  description,
  date,
  place,
  slug
}`

// means:
// 1. *_type == "project" → look only at Projects.
// 2. slug.current == $project → find the project whose slug matches the URL slug.
// 3. [0] → take that project. we use [0] since sanity creates a list
// 4. { title, description } → give me its title and description.

export async function projectFetch(project){
       return client.fetch(query,{project})
}