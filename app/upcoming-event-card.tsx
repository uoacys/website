import Image from "next/image";
import type { HuiaEventCardDetails } from "./huia-event-feed";

const availabilityLabels = {
  available: null,
  full: "Full",
  waitlist: "Waitlist open",
  closed: "Registration closed",
} satisfies Record<HuiaEventCardDetails["availability"], string | null>;

export function UpcomingEventCard({ event }: { event: HuiaEventCardDetails }) {
  const availability = availabilityLabels[event.availability];

  return (
    <article className="space-y-2 border p-4">
      {event.imageUrl && (
        <Image
          src={event.imageUrl}
          alt=""
          width={640}
          height={360}
          unoptimized
          className="aspect-video w-full object-cover"
        />
      )}
      <h3 className="font-semibold">
        <a href={event.url} className="underline">
          {event.name}
        </a>
      </h3>
      <p>{event.formattedDates}</p>
      {event.location && <p>{event.location}</p>}
      {event.excerpt && <p>{event.excerpt}</p>}
      <p>{event.price.formatted}</p>
      {availability && <p>{availability}</p>}
    </article>
  );
}
