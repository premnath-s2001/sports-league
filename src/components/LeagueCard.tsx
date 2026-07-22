import type { League } from "../types/league";

interface LeagueCardProps {
  league: League;
  isSelected: boolean;
  onClick: (leagueId: string) => void;
}

export function LeagueCard({ league, isSelected, onClick }: LeagueCardProps) {
  const className = isSelected
    ? "league-card league-card--selected"
    : "league-card";

  return (
    <button
      type="button"
      className={className}
      onClick={() => onClick(league.idLeague)}
      aria-pressed={isSelected}
    >
      <h3 className="league-card__name">{league.strLeague}</h3>
      <p className="league-card__sport">{league.strSport}</p>
      {league.strLeagueAlternate ? (
        <p className="league-card__alternate">{league.strLeagueAlternate}</p>
      ) : null}
    </button>
  );
}
