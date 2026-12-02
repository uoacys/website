"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchHuiaUpcomingEvents } from "./huia-event-feed";
import { UpcomingEventCard } from "./upcoming-event-card";

const huiaEventFeedUrl = "https://uoacys.huia.app/events.json";

/** Renders the upcoming events section, including Huia feed states. */
export function UpcomingEvents() {
  return (
    <section aria-labelledby="upcoming-events-heading">
      <h2 id="upcoming-events-heading" className="mb-2 text-xl font-semibold">
        Upcoming events
      </h2>
      <UpcomingEventsContent />
    </section>
  );
}

function UpcomingEventsContent() {
  const query = useQuery({
    queryKey: ["huia-upcoming-events"],
    queryFn: async ({ signal }) => {
      const feed = await fetchHuiaUpcomingEvents(huiaEventFeedUrl, signal);
      if (feed.status === "ready") return feed.events;

      throw new Error(
        feed.status === "invalid-feed"
          ? "Huia upcoming events feed returned invalid data"
          : "Huia upcoming events feed is unavailable",
      );
    },
    staleTime: 60_000,
    retry: false,
  });

  if (query.isPending) return <p>Loading upcoming events…</p>;
  if (!query.data) return <p>Upcoming events are temporarily unavailable.</p>;
  if (query.data.length === 0) return <p>No upcoming events yet.</p>;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {query.data.map((event) => (
        <li key={event.id}>
          <UpcomingEventCard event={event} />
        </li>
      ))}
    </ul>
  );
}
