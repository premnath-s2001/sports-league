import { useMemo, useState } from "react";
import { BadgePanel } from "./components/BadgePanel";
import { LeagueList } from "./components/LeagueList";
import { SearchBar } from "./components/SearchBar";
import { SportFilterDropdown } from "./components/SportFilterDropdown";
import { useDebounce } from "./hooks/useDebounce";
import { useLeagues } from "./hooks/useLeagues";
import { filterLeagues, getUniqueSports } from "./utils/filterLeagues";

function App() {
  const { data: leagues = [], isLoading, isError, error } = useLeagues();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSport, setSelectedSport] = useState("All Sports");
  const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);

  const debouncedSearch = useDebounce(searchQuery, 250);

  const sports = useMemo(() => getUniqueSports(leagues), [leagues]);

  const filteredLeagues = useMemo(
    () => filterLeagues(leagues, debouncedSearch, selectedSport),
    [leagues, debouncedSearch, selectedSport],
  );

  const selectedLeague = useMemo(
    () =>
      leagues.find((league) => league.idLeague === selectedLeagueId) ?? null,
    [leagues, selectedLeagueId],
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-brand">
          <span className="app-brand__name">Sporty</span>
          <span className="app-brand__divider" aria-hidden="true">
            |
          </span>
          <span className="app-brand__desc">Sports Leagues Explorer</span>
        </h1>
      </header>

      <section className="filters" aria-label="League filters">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <SportFilterDropdown
          sports={sports}
          value={selectedSport}
          onChange={setSelectedSport}
        />
      </section>

      {isLoading ? (
        <div className="status-message" role="status">
          <span className="spinner" aria-hidden="true" />
          Loading leagues...
        </div>
      ) : null}

      {isError ? (
        <div className="error-message" role="alert">
          {error instanceof Error ? error.message : "Failed to load leagues."}
        </div>
      ) : null}

      {!isLoading && !isError && leagues.length === 0 ? (
        <div className="status-message" role="status">
          No leagues were returned by the API.
        </div>
      ) : null}

      {!isLoading && !isError && leagues.length > 0 ? (
        <div className="content-layout">
          <main className="content-main">
            <div className="section-label">
              Showing {filteredLeagues.length} of {leagues.length} leagues
            </div>
            <LeagueList
              leagues={filteredLeagues}
              selectedLeagueId={selectedLeagueId}
              onSelectLeague={setSelectedLeagueId}
            />
          </main>
          <div className="badge-column">
            <h2 className="section-label">Season Badge</h2>
            <BadgePanel
              leagueId={selectedLeagueId}
              leagueName={selectedLeague?.strLeague ?? null}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
