import { About } from "@/components/sections/home/About";
import { Experience } from "@/components/sections/home/Experience";
import { Hero } from "@/components/sections/home/Hero";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { Toolbox } from "@/components/sections/home/Toolbox";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Toolbox />
      <About />
    </>
  );
}
