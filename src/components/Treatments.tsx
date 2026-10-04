import Image from "next/image";
import { business, whatsappLink } from "@/data/business";
import { images, type SiteImage } from "@/data/images";
import { formatPrice, treatmentGroups, type Treatment } from "@/data/treatments";
import { ArrowIcon } from "./icons";

function TreatmentItem({ treatment }: { treatment: Treatment }) {
  const headingId = `treatment-${treatment.id}`;
  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col border-t border-line py-8 md:[&:nth-child(-n+2)]:border-t-0 md:[&:nth-child(-n+2)]:pt-0 [&:first-child]:border-t-0 [&:first-child]:pt-0"
    >
      <h4 id={headingId} className="font-serif text-[1.65rem] leading-tight text-forest">
        {treatment.name}
      </h4>
      <p className="mt-2.5 leading-relaxed text-muted">{treatment.description}</p>

      <dl className="mt-5 grid gap-y-2">
        {treatment.options.map((option) => (
          <div key={option.label} className="flex items-baseline gap-3">
            <dt className="flex flex-1 items-baseline gap-3 text-[0.95rem] text-ink">
              {option.label}
              <span aria-hidden="true" className="flex-1 border-b border-dotted border-ink/25" />
            </dt>
            <dd className="font-serif text-xl font-semibold text-ink lining-nums tabular-nums">
              {formatPrice(option.price)}
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={whatsappLink(treatment.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-5 text-[0.95rem] font-medium text-forest underline decoration-forest/30 underline-offset-[6px] transition-colors hover:decoration-forest"
      >
        Enquire about this treatment
        <span className="sr-only">: {treatment.name}, on WhatsApp (opens in a new tab)</span>
        <ArrowIcon className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
      </a>
    </article>
  );
}

export function Treatments() {
  return (
    <section id="treatments" aria-labelledby="treatments-heading" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold-ink">Treatments &amp; prices</p>
            <h2 id="treatments-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl">
              Choose the treatment that suits you
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Every treatment and price is listed below. When you’ve found the right one, send
              me a WhatsApp message with the treatment already filled in.
            </p>
          </div>
          <div className="space-y-4 lg:col-span-5">
            <p className="border-l-2 border-gold pl-4 leading-relaxed text-ink">
              Sending an enquiry does not confirm a booking. Your appointment is confirmed once
              I reply to agree a time.
            </p>
            <p className="pl-[1.125rem] text-sm leading-relaxed text-muted">
              <span className="font-medium text-ink">Payment accepted:</span>{" "}
              {business.paymentMethods.join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-14 space-y-14 lg:mt-20 lg:space-y-20">
          {treatmentGroups.map((group) => {
            const photo: SiteImage | null = group.image ? images[group.image] : null;
            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <h3
                  id={`group-${group.id}`}
                  className="mb-6 flex items-center gap-4 font-sans text-xs font-semibold tracking-[0.18em] text-gold-ink uppercase"
                >
                  {group.title}
                  <span aria-hidden="true" className="h-px flex-1 bg-gold/50" />
                </h3>
                <div className="grid bg-ivory px-6 py-9 sm:px-10 md:grid-cols-2 md:gap-x-14 lg:px-14 lg:py-12">
                  {group.treatments.map((t) => (
                    <TreatmentItem key={t.id} treatment={t} />
                  ))}
                  {photo && (
                    <div className="relative mt-8 hidden min-h-72 overflow-hidden bg-sand md:block">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 76rem) 500px, 45vw"
                        className="object-cover"
                        style={{ objectPosition: photo.position }}
                      />
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
