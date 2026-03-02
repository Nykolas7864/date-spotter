// ============================================================
// REQUEST TYPES (Frontend -> Netlify Function)
// ============================================================

export type BudgetLevel = '$' | '$$' | '$$$' | '$$$$';

export interface DateSearchRequest {
  location: string;
  vibe: string;
  budgets: BudgetLevel[];
  dayTime?: string;
  excludeNames?: string[];
  startRank?: number;
}

// ============================================================
// GOOGLE PLACES MAPPED TYPES (used by Netlify Function)
// ============================================================

export interface PlaceResult {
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
// AI RESPONSE TYPES (Netlify Function -> Frontend)
// ============================================================

export interface NearbyActivity {
  name: string;
  type: string;
  description: string;
}

export interface DateSpotRecommendation {
  rank: number;
  name: string;
  address: string;
  rating: number;
  priceLevel: string;
  hours: string;
  vibeMatch: number;
  dateScore: number;
  whyGreatForDate: string;
  bestFor: string;
  proTip: string;
  nearbyActivities: NearbyActivity[];
  websiteUrl?: string;
  googleMapsUrl?: string;
}

export interface DateSearchResponse {
  spots: DateSpotRecommendation[];
  searchSummary: string;
  vibeDescription: string;
}

// ============================================================
// UI STATE TYPES
// ============================================================

export interface SearchState {
  results: DateSearchResponse | null;
  isLoading: boolean;
  error: string | null;
}

export interface VibeOption {
  id: string;
  label: string;
  emoji: string;
  description: string;
}
