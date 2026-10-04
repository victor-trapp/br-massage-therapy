import { business, whatsappLink } from "@/data/business";
import { ChatIcon, PhoneIcon } from "./icons";

/**
 * Fixed enquiry bar for small screens. The page reserves matching space at
 * the bottom (bottom padding on the footer) so it never covers content.
 */
export function MobileCta() {
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-30 border-t border-on-deep/15 bg-deep/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
      <div className="flex gap-3">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-sm bg-ivory px-4 font-medium text-forest"
        >
          <ChatIcon />
          Enquire on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={business.phone.href}
          aria-label={`Call ${business.phone.display}`}
          className="flex min-h-12 w-12 items-center justify-center rounded-sm border border-on-deep/30 text-on-deep"
        >
          <PhoneIcon />
        </a>
      </div>
    </div>
  );
}
