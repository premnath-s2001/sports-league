import type { League } from "../types/league";

export function filterLeagues(
  leagues: League[],
  searchQuery: string,
  selectedSport: string,
): League[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return leagues.filter((league) => {
    const matchesSport =
      selectedSport === "All Sports" || league.strSport === selectedSport;

    if (!matchesSport) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const name = league.strLeague.toLowerCase();
    const alternate = league.strLeagueAlternate?.toLowerCase() ?? "";

    return (
      name.includes(normalizedQuery) || alternate.includes(normalizedQuery)
    );
  });
}

export function getUniqueSports(leagues: League[]): string[] {
  const sports = new Set(leagues.map((league) => league.strSport));
  return Array.from(sports).sort((a, b) => a.localeCompare(b));
}
