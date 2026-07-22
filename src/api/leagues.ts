import type { AllLeaguesResponse, SeasonsResponse } from "../types/league";

const BASE_URL = "https://www.thesportsdb.com/api/v1/json/3";

export async function fetchAllLeagues(): Promise<AllLeaguesResponse> {
  const response = await fetch(`${BASE_URL}/all_leagues.php`);

  if (!response.ok) {
    throw new Error(`Failed to fetch leagues (${response.status})`);
  }

  return response.json() as Promise<AllLeaguesResponse>;
}

export async function fetchSeasonBadge(
  leagueId: string,
): Promise<SeasonsResponse> {
  const response = await fetch(
    `${BASE_URL}/search_all_seasons.php?badge=1&id=${leagueId}`,
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch season badge (${response.status})`);
  }

  return response.json() as Promise<SeasonsResponse>;
}
