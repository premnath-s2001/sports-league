import { useQuery } from "@tanstack/react-query";
import { fetchSeasonBadge } from "../api/leagues";

export function useSeasonBadge(leagueId: string | null) {
  return useQuery({
    queryKey: ["seasonBadge", leagueId],
    queryFn: () => fetchSeasonBadge(leagueId!),
    enabled: Boolean(leagueId),
    staleTime: Infinity,
    select: (data) => data.seasons?.[0] ?? null,
  });
}
