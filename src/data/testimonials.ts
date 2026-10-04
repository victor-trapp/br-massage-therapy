/**
 * Client feedback, transcribed word for word from the screenshots supplied
 * in the brief (spelling and punctuation left as written, emoji removed).
 *
 * Names, dates, ratings and the platform were not supplied and are not shown.
 * Before launch, confirm each client is happy for their words to be published.
 */

export type Testimonial = {
  quote: string;
  /** Treatment mentioned by the client, if any. */
  treatment?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Thanks again for such a great deep tissue massage. Really appreciated it — you definitely worked through some of the tightness and I’m feeling much better already. Top session",
    treatment: "Deep Tissue Massage",
  },
  {
    quote:
      "Booking a massage session with Bruna is the best way of starting the weekend! I felt incredibly relaxed and calm afterwards… looking forward to book the next one!",
  },
  {
    quote:
      "Bruna is an amazing masseuse - i was feeling really tense around my shoulders - she got me to relax very quickly. perfect pressure. i would highly recommend 100%",
  },
  {
    quote:
      "amazing therapist, pressure was spot on and definitely will be booking in for future sessions. Highly reccomend and thank you!",
  },
  {
    quote:
      "Bruna has great hands - she applied just the right amount of pressure so that my body felt wonderfully relaxed and revitalised",
  },
];
