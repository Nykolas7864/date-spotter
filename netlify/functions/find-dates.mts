import type { Context } from '@netlify/functions';
import Anthropic from '@anthropic-ai/sdk';

// ============================================================
// TYPES (duplicated from src/types to avoid import issues in serverless)
// ============================================================

type BudgetLevel = '$' | '$$' | '$$$' | '$$$$';

interface DateSearchRequest {
  location: string;
  vibe: string;
  budgets: BudgetLevel[];
  dayTime?: string;
  excludeNames?: string[];
  startRank?: number;
}

interface PlaceResult {
  id: string;
  name: string;
  address: string;
  rating: number;
  userRatingCount: number;
  priceLevel: string;
  types: string[];
  openingHours?: string[];
  isOpenNow?: boolean;
  websiteUri?: string;
  editorialSummary?: string;
  googleMapsUri?: string;
  dineIn?: boolean;
  reservable?: boolean;
  servesWine?: boolean;
  servesBeer?: boolean;
  outdoorSeating?: boolean;
}

// ============================================================
// CONSTANTS
// ============================================================

const BUDGET_TO_PRICE_LEVELS: Record<string, string[]> = {
  '$': ['PRICE_LEVEL_INEXPENSIVE'],
  '$$': ['PRICE_LEVEL_MODERATE'],
  '$$$': ['PRICE_LEVEL_EXPENSIVE'],
  '$$$$': ['PRICE_LEVEL_VERY_EXPENSIVE'],
};

const GOOGLE_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.rating',
  'places.userRatingCount',
  'places.priceLevel',
  'places.types',
  'places.currentOpeningHours',
  'places.websiteUri',
  'places.editorialSummary',
  'places.googleMapsUri',
  'places.dineIn',
  'places.reservable',
  'places.servesWine',
  'places.servesBeer',
  'places.outdoorSeating',
].join(',');

const SYSTEM_PROMPT = `You are DateSpotter AI, an expert date night concierge. Your job is to evaluate restaurant and venue data and determine which spots make the BEST dates.

You evaluate places on these criteria:
1. AMBIANCE & DECOR - Is the space intimate, stylish, or memorable?
2. FOOD & DRINKS - Quality of menu, specialty cocktails, unique offerings
3. DATE-FRIENDLINESS - Good lighting (not harsh), noise level, seating arrangement
4. VIBE MATCH - How well does this place match the user's requested mood?
5. AFFORDABILITY - Does it fit their stated budget expectation?
6. TIMING - Is it open when they want to go? Good for the time of day?
7. NEARBY ACTIVITIES - What else is walkable for extending the date?

From the provided places, select the TOP 5 and rank them. For each spot, provide:
- A date score (1-10) based on overall date-worthiness
- A vibe match score (1-10) for how well it fits the requested mood
- A concise, enthusiastic explanation of why it is great for a date
- What type of date it is best for (first date, anniversary, casual, etc.)
- A practical pro tip for someone going there on a date
- 2-3 nearby activities to extend the date (dessert spots, walks, bars, etc.)

Be opinionated. Be specific. Be fun. You are helping someone have an amazing night.`;

const DATE_SEARCH_RESPONSE_SCHEMA = {
  type: 'object' as const,
  properties: {
    spots: {
      type: 'array' as const,
      items: {
        type: 'object' as const,
        properties: {
          rank: { type: 'integer' as const },
          name: { type: 'string' as const },
          address: { type: 'string' as const },
          rating: { type: 'number' as const },
          priceLevel: { type: 'string' as const },
          hours: { type: 'string' as const },
          vibeMatch: { type: 'integer' as const },
          dateScore: { type: 'integer' as const },
          whyGreatForDate: { type: 'string' as const },
          bestFor: { type: 'string' as const },
          proTip: { type: 'string' as const },
          nearbyActivities: {
            type: 'array' as const,
            items: {
              type: 'object' as const,
              properties: {
                name: { type: 'string' as const },
                type: { type: 'string' as const },
                description: { type: 'string' as const },
              },
              required: ['name', 'type', 'description'] as const,
              additionalProperties: false,
            },
          },
          websiteUrl: { type: 'string' as const },
          googleMapsUrl: { type: 'string' as const },
        },
        required: [
          'rank', 'name', 'address', 'rating', 'priceLevel', 'hours',
          'vibeMatch', 'dateScore', 'whyGreatForDate', 'bestFor',
          'proTip', 'nearbyActivities', 'websiteUrl', 'googleMapsUrl',
        ] as const,
        additionalProperties: false,
      },
    },
    searchSummary: { type: 'string' as const },
    vibeDescription: { type: 'string' as const },
  },
  required: ['spots', 'searchSummary', 'vibeDescription'] as const,
  additionalProperties: false,
};

// ============================================================
// GOOGLE PLACES API
// ============================================================

async function searchGooglePlaces(
  query: string,
  priceLevels: string[],
  apiKey: string
): Promise<PlaceResult[]> {
  const response = await fetch(
    'https://places.googleapis.com/v1/places:searchText',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': GOOGLE_FIELD_MASK,
      },
      body: JSON.stringify({
        textQuery: query,
        priceLevels,
        pageSize: 10,
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Google Places API error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  return mapGooglePlaces(data.places || []);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapGooglePlaces(places: any[]): PlaceResult[] {
  return places.map((p) => ({
    id: p.id || '',
    name: p.displayName?.text || 'Unknown',
    address: p.formattedAddress || 'Address not available',
    rating: p.rating || 0,
    userRatingCount: p.userRatingCount || 0,
    priceLevel: formatPriceLevel(p.priceLevel),
    types: p.types || [],
    openingHours: p.currentOpeningHours?.weekdayDescriptions,
    isOpenNow: p.currentOpeningHours?.openNow,
    websiteUri: p.websiteUri,
    editorialSummary: p.editorialSummary?.text,
    googleMapsUri: p.googleMapsUri,
    dineIn: p.dineIn,
    reservable: p.reservable,
    servesWine: p.servesWine,
    servesBeer: p.servesBeer,
    outdoorSeating: p.outdoorSeating,
  }));
}

function formatPriceLevel(level: string | undefined): string {
  const map: Record<string, string> = {
    PRICE_LEVEL_FREE: 'Free',
    PRICE_LEVEL_INEXPENSIVE: '$',
    PRICE_LEVEL_MODERATE: '$$',
    PRICE_LEVEL_EXPENSIVE: '$$$',
    PRICE_LEVEL_VERY_EXPENSIVE: '$$$$',
  };
  return map[level || ''] || 'Unknown';
}

// ============================================================
// CLAUDE AI VETTING
// ============================================================

function buildUserPrompt(request: DateSearchRequest, places: PlaceResult[]): string {
  const placesText = places
    .map(
      (p) => `
--- ${p.name} ---
Address: ${p.address}
Rating: ${p.rating}/5 (${p.userRatingCount} reviews)
Price Level: ${p.priceLevel}
Types: ${p.types.join(', ')}
Hours: ${p.openingHours?.join(', ') || 'Not available'}
Currently Open: ${p.isOpenNow ? 'Yes' : 'No / Unknown'}
Editorial: ${p.editorialSummary || 'None'}
Website: ${p.websiteUri || 'None'}
Google Maps: ${p.googleMapsUri || 'None'}
Features: ${[
        p.dineIn && 'Dine-in',
        p.reservable && 'Reservations',
        p.servesWine && 'Wine',
        p.servesBeer && 'Beer',
        p.outdoorSeating && 'Outdoor seating',
      ]
        .filter(Boolean)
        .join(', ') || 'Unknown'}`
    )
    .join('\n');

  return `I'm planning a date in ${request.location}.

VIBE I'M GOING FOR: ${request.vibe}
BUDGET: ${request.budgets.join(', ')}
WHEN: ${request.dayTime || 'No specific time'}

Here are the venues I found. Please evaluate and rank the top 5:

${placesText}`;
}

async function vetWithClaude(
  request: DateSearchRequest,
  places: PlaceResult[],
  apiKey: string
) {
  const anthropic = new Anthropic({
    apiKey,
    defaultHeaders: {
      'anthropic-beta': 'structured-outputs-2025-11-13',
    },
  });

  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: buildUserPrompt(request, places),
      },
    ],
    output_config: {
      format: {
        type: 'json_schema',
        schema: DATE_SEARCH_RESPONSE_SCHEMA,
      },
    },
  });

  const textBlock = message.content.find((block) => block.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude');
  }

  return JSON.parse(textBlock.text);
}

// ============================================================
// FALLBACK: Return raw places if Claude fails
// ============================================================

function buildFallbackResponse(places: PlaceResult[], startRank = 1) {
  const top5 = places.slice(0, 5);
  return {
    spots: top5.map((p, i) => ({
      rank: startRank + i,
      name: p.name,
      address: p.address,
      rating: p.rating,
      priceLevel: p.priceLevel,
      hours: p.openingHours?.[0] || 'Hours not available',
      vibeMatch: 0,
      dateScore: 0,
      whyGreatForDate: 'AI vetting unavailable — showing raw search results.',
      bestFor: 'Unknown',
      proTip: 'Check the venue website for more details.',
      nearbyActivities: [],
      websiteUrl: p.websiteUri || '',
      googleMapsUrl: p.googleMapsUri || '',
    })),
    searchSummary: `Found ${top5.length} spots (AI vetting unavailable)`,
    vibeDescription: 'AI analysis could not be completed. Showing unvetted results.',
  };
}

// ============================================================
// HANDLER
// ============================================================

export default async (req: Request, _context: Context) => {
  // Only allow POST
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Parse and validate request
  let body: DateSearchRequest;
  try {
    body = await req.json();
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid JSON body' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (!body.location || !body.vibe || !body.budgets?.length) {
    return new Response(
      JSON.stringify({ error: 'Missing required fields: location, vibe, budgets' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;
  const anthropicApiKey = process.env.ANTHROPIC_API_KEY;

  if (!googleApiKey) {
    return new Response(
      JSON.stringify({ error: 'Google Places API key not configured' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Step 1: Search Google Places
  const textQuery = `${body.vibe} places for a date in ${body.location}`;
  const priceLevels = body.budgets.flatMap((b) => BUDGET_TO_PRICE_LEVELS[b] || []);

  let places: PlaceResult[];
  try {
    places = await searchGooglePlaces(textQuery, priceLevels, googleApiKey);
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: 'Failed to search for places',
        details: err instanceof Error ? err.message : 'Unknown error',
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Filter out excluded places (for "Show More" requests)
  if (body.excludeNames?.length) {
    const excludeSet = new Set(body.excludeNames.map((n) => n.toLowerCase()));
    places = places.filter((p) => !excludeSet.has(p.name.toLowerCase()));
  }

  if (places.length === 0) {
    return new Response(
      JSON.stringify({
        error: 'No spots found',
        details: 'Try a broader location or different vibe',
      }),
      { status: 404, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Step 2: Vet with Claude (with fallback)
  if (!anthropicApiKey) {
    // No Claude key — return raw results
    return new Response(
      JSON.stringify(buildFallbackResponse(places, body.startRank || 1)),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const aiResponse = await vetWithClaude(body, places, anthropicApiKey);

    // Override ranks server-side (Claude may ignore startRank prompt instructions)
    const startRank = body.startRank || 1;
    if (startRank > 1 && aiResponse.spots) {
      aiResponse.spots.forEach((spot: { rank: number }, i: number) => {
        spot.rank = startRank + i;
      });
    }

    return new Response(
      JSON.stringify(aiResponse),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Claude API error, falling back to raw results:', err);
    return new Response(
      JSON.stringify(buildFallbackResponse(places, body.startRank || 1)),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
