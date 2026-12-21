import Image from "next/image";

import { Globe } from "@/components/organisms/Globe";
import { ShotZoom } from "@/components/organisms/ShotZoom";
import { OFF_THE_CLOCK } from "@/content/site";

const PHOTO = { src: "/assets/Shendy.webp", alt: "Shendy smiling on a rocky coast, giving a peace sign", width: 1600, height: 1061 };

/**
 * Short and human, and one screen tall from `lg` (measured at 1440×900 and 1366×768). The polaroid is pinned to the
 * title, tilted right, and pops out straight on hover, so the bio keeps its whole column; the globe, big and free to play with, takes the other
 * column with its caption under it. Phones and tablets stack the words over the globe.
 */
export const About = () => (
  <section id="about" className="overflow-x-clip border-t border-line">
    <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-10 lg:py-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]">
      <div>
        <header className="mb-8 flow-root lg:flex lg:items-center">
          <figure className="relative z-10 float-right mt-1 ml-4 w-28 shrink-0 rotate-6 transition-[rotate,scale,box-shadow] duration-500 ease-[var(--ease-spring)] hover:rotate-0 hover:scale-125 hover:shadow-[0_28px_60px_-24px_var(--ink)] lg:order-last lg:float-none lg:mt-0 lg:-ml-6 rounded-2xl bg-surface p-1.5 shadow-[0_18px_40px_-20px_var(--ink)] sm:w-32">
            <ShotZoom shot={PHOTO} className="relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-xl">
              {/* Cropped from a landscape photo and grown on hover: ~300 CSS px wide is what it really needs. */}
              <Image src={PHOTO.src} alt={PHOTO.alt} fill sizes="320px" className="object-cover object-[42%_70%]" />
            </ShotZoom>
            <figcaption className="px-0.5 pt-1.5 text-xs leading-snug">
              <span className="block font-semibold">Shendy Putra Perdana Yohansah</span>
              <span className="text-muted-foreground">Jakarta, Indonesia</span>
            </figcaption>
          </figure>
          <div>
            <p className="kicker mb-3">About</p>
            <h2 className="head text-4xl sm:text-6xl lg:text-5xl">Civil engineer, then software engineer, now product.</h2>
          </div>
        </header>

        <div className="max-w-xl text-lg text-pretty [&>p+p]:mt-4">
          <p>
            I studied civil engineering, joined a full stack bootcamp in 2021, and moved into building production
            frontends for enterprise HR Tech and banking products.
          </p>
          <p>
            Along the way I noticed the expensive bugs were rarely in the code. They were in the questions nobody asked
            during planning. So now I write the spec, and I still open the editor to prototype it before anyone builds
            the backend.
          </p>
        </div>

        <h3 className="mt-7 text-sm font-bold">Off the clock</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {OFF_THE_CLOCK.map((item) => (
            <li key={item.name} className="flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pr-3.5 pl-2 text-sm">
              <Image src={item.src} alt="" width={24} height={24} className="size-6 object-contain" />
              {item.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-[30rem]">
        <Globe />
        <div className="mt-4 border-l-2 border-accent pl-4">
          <h3 className="text-xl font-bold">Jakarta, UTC+7. Working with teams anywhere.</h3>
          <p className="mt-2 text-muted-foreground text-pretty">
            The lit half of this globe is today&apos;s real daylight, worked out from where the Sun is right now. Drag it
            around. Under the hood it&apos;s three.js and a shader — the same craft behind my earlier 3D site.
          </p>
        </div>
      </div>
    </div>
  </section>
);
