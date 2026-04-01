import { client } from "@/lib/sanity";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Projects from "@/components/Projects"; // <--- MAKE SURE THIS IS HERE
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

async function getData() {
  const query = `{
    "profile": *[_type == "profile"][0],
    "education": *[_type == "education"] | order(endDate desc),
    "projects": *[_type == "project"],
    "certs": *[_type == "certification"] | order(dateEarned desc)
  }`;
  return await client.fetch(query);
}

export default async function Home() {
  const { profile, education, projects, certs } = await getData();

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero profile={profile} />
      <Education education={education} />
      <Projects projects={projects} />
      <Certifications certs={certs} />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </main>
  );
}