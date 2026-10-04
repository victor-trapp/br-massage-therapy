import Image from "next/image";
import { business, navigation, whatsappLink } from "@/data/business";
import { images } from "@/data/images";
import { ButtonLink } from "./ButtonLink";
import { ChatIcon } from "./icons";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="on-dark sticky top-0 z-40 bg-deep text-on-deep">
      <div className="container-page flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <a href="#top" className="shrink-0" aria-label={`${business.fullName} – back to top`}>
          <Image
            src={images.logo.src}
            width={images.logo.width}
            height={images.logo.height}
            alt=""
            preload
            sizes="120px"
            className="h-[3.75rem] w-auto lg:h-[4.5rem]"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.95rem] tracking-wide text-on-deep/90 transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden md:block lg:ml-0">
          <ButtonLink href={whatsappLink()} variant="light" external>
            <ChatIcon />
            Enquire on WhatsApp
          </ButtonLink>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
