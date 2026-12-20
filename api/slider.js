import { client } from "@/sanity/lib/client";

const query = `*[_type == "slider"].image`

export async function sliderFetch(){
       return client.fetch(query)
}