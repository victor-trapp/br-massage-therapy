import Image from "next/image";
import { whatsappLink } from "@/data/business";
import { images } from "@/data/images";
import { ButtonLink } from "./ButtonLink";
import { ChatIcon } from "./icons";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="relative isolate mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand">
            <Image
              src={images.portrait.src}
              alt={images.portrait.alt}
              fill
              sizes="(min-width: 76rem) 440px, (min-width: 64rem) 38vw, (min-width: 28rem) 448px, 100vw"
              className="object-cover"
              style={{ objectPosition: images.portrait.position }}
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 -z-10 hidden h-full w-full bg-sand sm:block"
          />
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow text-gold-ink">About me</p>
          <h2 id="about-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl">
            Hi, I’m Bruna
          </h2>
          <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I’m originally from Brazil and a qualified massage therapist based in West London.
            </p>
            <p>
              My background in massage and body treatments began in Brazil, and I continued my
              professional training here in London.
            </p>
            <p>
              BR Massage Therapy is my own private treatment space, created to offer a
              comfortable and professional experience where you can take some time for
              yourself, relax and feel well looked after.
            </p>
            <p className="text-ink">I’d love to welcome you for your next treatment.</p>
          </div>
          <p className="mt-6 font-serif text-2xl italic text-forest">Bruna Nowasck</p>
          <div className="mt-9">
            <ButtonLink href={whatsappLink()} external>
              <ChatIcon />
              Enquire on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
