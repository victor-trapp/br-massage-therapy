import Image from "next/image";
import { business, directionsUrl, whatsappLink } from "@/data/business";
import { images } from "@/data/images";
import { ButtonLink } from "./ButtonLink";
import { ChatIcon, InstagramIcon, PhoneIcon, PinIcon } from "./icons";

export function FindUs() {
  return (
    <section id="find-us" aria-labelledby="find-us-heading" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-ink">Find us &amp; contact</p>
          <h2 id="find-us-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl">
            Visiting the studio
          </h2>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:gap-x-12">
            <div>
              <h3 className="text-2xl text-forest">Address</h3>
              <address className="mt-3 leading-relaxed not-italic text-ink">
                {business.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <ul className="mt-5 space-y-2 text-[0.95rem] leading-relaxed text-muted">
                {business.travel.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <ButtonLink href={directionsUrl} variant="secondary" external className="mt-6">
                <PinIcon />
                Get directions
              </ButtonLink>
            </div>

            <div>
              <h3 className="text-2xl text-forest">Opening hours</h3>
              <dl className="mt-3 divide-y divide-line border-y border-line">
                {business.openingHours.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-ink">{row.label}</dt>
                    <dd className="text-right text-muted">{row.hours}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[0.95rem] font-medium text-ink">{business.openingHoursNote}</p>

              <h3 className="mt-9 text-2xl text-forest">Payment</h3>
              <ul className="mt-3 space-y-1 text-muted">
                {business.paymentMethods.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2">
              <h3 className="text-2xl text-forest">Get in touch</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                <li>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-3 text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-forest"
                  >
                    <ChatIcon className="size-5 shrink-0 text-forest" />
                    WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={business.phone.href}
                    className="flex min-h-12 items-center gap-3 text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-forest"
                  >
                    <PhoneIcon className="size-5 shrink-0 text-forest" />
                    {business.phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={business.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-3 text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-forest"
                  >
                    <InstagramIcon className="size-5 shrink-0 text-forest" />
                    {business.instagram.handle}
                    <span className="sr-only"> on Instagram (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
              <div className="mt-8 bg-ivory p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
                <p className="leading-relaxed text-muted">
                  The quickest way to arrange an appointment is a WhatsApp message. Your booking
                  is confirmed once I reply.
                </p>
                <ButtonLink href={whatsappLink()} external className="mt-4 shrink-0 sm:mt-0">
                  <ChatIcon />
                  Enquire on WhatsApp
                </ButtonLink>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden bg-line sm:aspect-[16/10] lg:aspect-[3/4]">
              <Image
                src={images.entrance.src}
                alt={images.entrance.alt}
                fill
                sizes="(min-width: 76rem) 460px, (min-width: 64rem) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: images.entrance.position }}
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">
              The entrance to K T Summit House, 100 Hanger Lane. BR Massage Therapy is on the
              first floor, Room 7.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
