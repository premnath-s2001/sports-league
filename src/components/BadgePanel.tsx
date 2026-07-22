import { memo } from "react";
import { useSeasonBadge } from "../hooks/useSeasonBadge";

interface BadgePanelProps {
  leagueId: string | null;
  leagueName: string | null;
}

function BadgePanelComponent({ leagueId, leagueName }: BadgePanelProps) {
  const { data: season, isLoading, isError, error } = useSeasonBadge(leagueId);

  if (!leagueId) {
    return (
      <aside className="badge-panel">
        <h2 className="badge-panel__title">Season Badge</h2>
        <p className="badge-panel__placeholder">
          Select a league to view its season badge.
        </p>
      </aside>
    );
  }

  return (
    <aside className="badge-panel">
      <h2 className="badge-panel__title">Season Badge</h2>
      {leagueName ? (
        <p className="badge-panel__league-name">{leagueName}</p>
      ) : null}

      {isLoading ? (
        <div className="badge-panel__status" role="status">
          <span className="spinner" aria-hidden="true" />
          Loading badge...
        </div>
      ) : null}

      {isError ? (
        <p className="badge-panel__error" role="alert">
          {error instanceof Error
            ? error.message
            : "Failed to load season badge."}
        </p>
      ) : null}

      {!isLoading && !isError && !season?.strBadge ? (
        <p className="badge-panel__placeholder">
          No badge available for this league.
        </p>
      ) : null}

      {!isLoading && !isError && season?.strBadge ? (
        <div className="badge-panel__content">
          <img
            className="badge-panel__image"
            src={season.strBadge}
            alt={`${leagueName ?? "League"} season badge`}
          />
          {season.strDescriptionEN ? (
            <p className="badge-panel__description">
              {season.strDescriptionEN}
            </p>
          ) : (
            <p className="badge-panel__placeholder">
              No description available.
            </p>
          )}
        </div>
      ) : null}
    </aside>
  );
}

export const BadgePanel = memo(BadgePanelComponent);
