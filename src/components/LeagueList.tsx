import type { League } from "../types/league";
import { LeagueCard } from "./LeagueCard";

interface LeagueListProps {
  leagues: League[];
  selectedLeagueId: string | null;
  onSelectLeague: (leagueId: string) => void;
}

export function LeagueList({
  leagues,
  selectedLeagueId,
  onSelectLeague,
}: LeagueListProps) {
  if (leagues.length === 0) {
    return (
      <div className="league-list__empty" role="status">
        No leagues match your filters.
      </div>
    );
  }

  return (
    <div className="league-list">
      {leagues.map((league) => (
        <LeagueCard
          key={league.idLeague}
          league={league}
          isSelected={league.idLeague === selectedLeagueId}
          onClick={onSelectLeague}
        />
      ))}
    </div>
  );
}
