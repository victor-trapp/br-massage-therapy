import Image from "next/image";
import { images } from "@/data/images";

export function Studio() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="on-dark bg-deep py-20 text-on-deep lg:py-28"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-gold">The treatment space</p>
            <h2 id="studio-heading" className="mt-4 text-4xl leading-tight sm:text-5xl">
              A quiet room of your own, a short walk from the Tube
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-on-deep-muted lg:col-span-6 lg:pb-2">
            Treatments take place in my private room on the first floor of K T Summit
            House on Hanger Lane. Soft light, warm natural textures and an unhurried pace
            make it an easy place to switch off.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          <figure className="col-span-2 lg:col-span-7">
            <div className="relative aspect-[5/4] overflow-hidden bg-forest">
              <Image
                src={images.treatmentRoom.src}
                alt={images.treatmentRoom.alt}
                fill
                sizes="(min-width: 76rem) 640px, (min-width: 64rem) 56vw, 100vw"
                className="object-cover"
                style={{ objectPosition: images.treatmentRoom.position }}
              />
            </div>
          </figure>

          <figure className="col-span-1 lg:col-span-5 lg:row-span-2">
            <div className="relative aspect-[3/4] overflow-hidden bg-forest lg:aspect-auto lg:h-full">
              <Image
                src={images.oilPump.src}
                alt={images.oilPump.alt}
                fill
                sizes="(min-width: 76rem) 460px, (min-width: 64rem) 40vw, 50vw"
                className="object-cover"
                style={{ objectPosition: images.oilPump.position }}
              />
            </div>
          </figure>

          <figure className="col-span-1 lg:col-span-3">
            <div className="relative aspect-[3/4] overflow-hidden bg-forest lg:aspect-square">
              <Image
                src={images.hotStones.src}
                alt={images.hotStones.alt}
                fill
                sizes="(min-width: 76rem) 270px, (min-width: 64rem) 24vw, 50vw"
                className="object-cover"
                style={{ objectPosition: images.hotStones.position }}
              />
            </div>
          </figure>

          <figure className="hidden lg:col-span-4 lg:block">
            <div className="relative aspect-[4/3] overflow-hidden bg-forest lg:aspect-auto lg:h-full">
              <Image
                src={images.woodenTool.src}
                alt={images.woodenTool.alt}
                fill
                sizes="(min-width: 76rem) 360px, 32vw"
                className="object-cover"
                style={{ objectPosition: images.woodenTool.position }}
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
