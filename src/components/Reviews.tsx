import { business } from "@/data/business";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { InstagramIcon } from "./icons";

function Quote({ testimonial, featured = false }: { testimonial: Testimonial; featured?: boolean }) {
  return (
    <figure
      className={
        featured
          ? "on-dark flex h-full flex-col bg-forest p-8 text-on-deep sm:p-10 lg:p-12"
          : "flex h-full flex-col border border-line bg-white/50 p-7 sm:p-8"
      }
    >
      <span
        aria-hidden="true"
        className={`block font-serif leading-none text-gold ${featured ? "text-7xl" : "text-5xl"}`}
      >
        “
      </span>
      <blockquote
        className={
          featured
            ? "mt-2 font-serif text-[1.75rem] leading-snug sm:text-[2.1rem]"
            : "mt-1 font-serif text-[1.35rem] leading-snug text-ink"
        }
      >
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className={`mt-auto pt-6 text-sm ${featured ? "text-on-deep-muted" : "text-muted"}`}>
        — Client{testimonial.treatment ? `, ${testimonial.treatment}` : ""}
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const [first, ...rest] = testimonials;
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-ink">Client feedback</p>
          <h2 id="reviews-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl">
            Kind words from clients
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
          {first && (
            <div className="lg:col-span-5">
              <Quote testimonial={first} featured />
            </div>
          )}
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {rest.map((t, i) => (
              <li key={i}>
                <Quote testimonial={t} />
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          <InstagramIcon className="size-5 shrink-0 text-forest" />
          See more of my work on Instagram:
          <a
            href={business.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
          >
            {business.instagram.handle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
