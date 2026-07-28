import { Quote, Star } from 'lucide-react'

const reviews = [
  {
    name: 'Priya Sharma',
    location: 'Civil Lines',
    rating: 5,
    body: 'The atta and rice quality is excellent, and prices are lower than the big apps. Delivery reached my door in under an hour.',
  },
  {
    name: 'Rohit Verma',
    location: 'Main Market',
    rating: 5,
    body: 'Arjun bhaiya always packs everything neatly and never sends anything close to expiry. My family orders here every week now.',
  },
  {
    name: 'Anita Gupta',
    location: 'Station Road',
    rating: 4,
    body: 'Ordering on WhatsApp is so convenient. The milk and eggs are always fresh and the discounts genuinely save money.',
  },
]

export function Reviews() {
  return (
    <div className="grid gap-3 sm:gap-4 lg:grid-cols-3">
      {reviews.map((review) => (
        <figure
          key={review.name}
          className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-6"
        >
          <Quote className="size-7 text-primary/70" aria-hidden="true" />
          <blockquote className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            {review.body}
          </blockquote>
          <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 font-serif text-sm font-bold text-primary">
              {review.name.charAt(0)}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">{review.name}</span>
              <span className="text-xs text-muted-foreground">
                {review.location}
              </span>
            </div>
            <span
              className="ml-auto flex gap-0.5"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  aria-hidden="true"
                  className={
                    i < review.rating
                      ? 'size-3.5 fill-primary text-primary'
                      : 'size-3.5 text-muted-foreground'
                  }
                />
              ))}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
