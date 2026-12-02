import { UpcomingEvents } from "@/features/events/upcoming-events";

export default function Home() {
  return (
    <main className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold">UOACYS</h1>
      <UpcomingEvents />
    </main>
  );
}
