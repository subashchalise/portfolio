import { createClient } from "next-sanity"; // <--- THIS LINE IS CRUCIAL
import imageUrlBuilder from "@sanity/image-url";

export const client = createClient({
  projectId: "oxeyw3ady", 
  dataset: "production",
  apiVersion: "2024-03-25",
  useCdn: false,
});

const builder = imageUrlBuilder(client);
export function urlFor(source) {
  return builder.image(source);
}