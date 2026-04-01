import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

export const client = createClient({
  projectId: "o4kovx4d", // <--- Use this ID from your screenshot
  dataset: "production",
  apiVersion: "2024-03-25",
  useCdn: false,
});

const builder = imageUrlBuilder(client);
export function urlFor(source) {
  return builder.image(source);
}