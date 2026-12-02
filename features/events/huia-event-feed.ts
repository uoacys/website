import { z } from "zod";

const httpUrl = z.url({ protocol: /^https?$/, normalize: true });

const huiaEventCardSchema = z.object({
  id: z.string(),
  url: httpUrl,
  name: z.string(),
  imageUrl: httpUrl.nullable(),
  formattedDates: z.string(),
  location: z.string().nullable(),
  excerpt: z.string(),
  price: z.object({ formatted: z.string() }),
  availability: z.enum(["available", "full", "waitlist", "closed"]),
});

const huiaEventFeedSchema = z.object({ events: z.array(huiaEventCardSchema) });

export type HuiaEventCardDetails = z.infer<typeof huiaEventCardSchema>;

type HuiaEventFeedResult =
  | { status: "ready"; events: HuiaEventCardDetails[] }
  | { status: "unavailable" }
  | { status: "invalid-feed" };

export async function fetchHuiaUpcomingEvents(
  feedUrl: string,
  signal: AbortSignal,
): Promise<HuiaEventFeedResult> {
  let response: Response;
  try {
    response = await fetch(feedUrl, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]),
    });
  } catch {
    return { status: "unavailable" };
  }

  if (!response.ok) return { status: "unavailable" };

  try {
    const payload: unknown = await response.json();
    const feed = huiaEventFeedSchema.safeParse(payload);
    if (feed.success) return { status: "ready", events: feed.data.events };
    return { status: "invalid-feed" };
  } catch {
    return { status: "invalid-feed" };
  }
}
