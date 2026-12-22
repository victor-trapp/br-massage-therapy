import Image from "next/image";
import { business, directionsUrl, navigation, whatsappLink } from "@/data/business";
import { images } from "@/data/images";
import { CurrentYear } from "./CurrentYear";

const linkClass = "text-on-deep/90 underline-offset-4 hover:text-gold hover:underline";

export function Footer() {
  return (
    // Bottom padding on small screens reserves space for the fixed WhatsApp bar (MobileCta).
    <footer className="on-dark bg-deep pb-[calc(5rem+env(safe-area-inset-bottom))] text-on-deep md:pb-0">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Image
            src={images.logo.src}
            width={images.logo.width}
            height={images.logo.height}
            alt={images.logo.alt}
            sizes="200px"
            className="h-auto w-48"
          />
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="eyebrow text-gold">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-gold">Contact</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={business.phone.href} className={linkClass}>
                {business.phone.display}
              </a>
            </li>
            <li>
              <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Instagram {business.instagram.handle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-gold">Studio</h2>
          <address className="mt-4 text-on-deep-muted not-italic leading-relaxed">
            {business.address.lines.slice(1).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`mt-3 inline-block ${linkClass}`}>
            Get directions<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="border-t border-on-deep/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-on-deep-muted sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> {business.fullName}. By appointment only.
          </p>
          <p>
            Developed by Victor Antunes ·{" "}
            <a
              href="https://www.instagram.com/victorantunesdev/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-gold hover:underline"
            >
              @victorantunesdev<span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
