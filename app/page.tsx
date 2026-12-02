import { UpcomingEvents } from "./upcoming-events";

export default function Home() {
  return (
    <main className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold">UOACYS</h1>
      <section aria-labelledby="upcoming-events-heading">
        <h2 id="upcoming-events-heading" className="mb-2 text-xl font-semibold">
          Upcoming events
        </h2>
        <UpcomingEvents />
      </section>
    </main>
  );
}
