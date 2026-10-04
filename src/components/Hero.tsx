import Image from "next/image";
import { whatsappLink } from "@/data/business";
import { images } from "@/data/images";
import { ButtonLink } from "./ButtonLink";
import { ArrowIcon, ChatIcon } from "./icons";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden">
      <div className="container-page grid items-center gap-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-16 lg:pt-20 lg:pb-24">
        <div className="lg:col-span-6 lg:pr-4">
          <p className="eyebrow text-gold-ink">Massage therapy by Bruna Nowasck</p>
          <h1
            id="hero-heading"
            className="mt-5 text-[2.75rem] leading-[1.05] text-forest sm:text-6xl lg:text-[4.25rem]"
          >
            Time to unwind.
            <span className="block italic text-ink/85">Care tailored to you.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            Professional massage therapy in Hanger Lane, West London. Relax in a private,
            welcoming treatment space, with every session shaped around how you feel and
            what you need on the day.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink()} external>
              <ChatIcon />
              Enquire on WhatsApp
            </ButtonLink>
            <ButtonLink href="#treatments" variant="secondary">
              Explore treatments
              <ArrowIcon />
            </ButtonLink>
          </div>

          <p className="mt-9 flex items-center gap-4 text-sm tracking-wide text-muted">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Hanger Lane, West London · By appointment only
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute -top-4 -right-4 hidden h-full w-full border border-gold/50 sm:block"
          />
          <div className="relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              preload
              sizes="(min-width: 76rem) 560px, (min-width: 64rem) 46vw, 100vw"
              className="object-cover"
              style={{ objectPosition: images.hero.position }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
