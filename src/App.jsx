import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./App.css";
import FilterBar from "./components/FilterBar/FilterBar";
import JobCard from "./components/JobCard/JobCard";
import SkeletonCard from "./components/SKeletonCard/SKeletonCard";
import StatsBar from "./components/StatsBar/StatsBar";
import useFilter from "./hooks/useFilter";
import useJobs from "./hooks/useJobs";
import useSavedJobs from "./hooks/useSavedJobs";
import ErrorState from "./components/ErrorState/ErrorState";
import EmptyState from "./components/EmptyState/EmptyState";

const TABS = ["all", "saved"];

function App() {
  const { jobs, isLoading, isError, error } = useJobs();
  const { savedIds, toggleSave, isSaved } = useSavedJobs();
  const {
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    stackFilter,
    setStackFilter,
    activeTab,
    setActiveTab,
    filteredJobs,
  } = useFilter(jobs, savedIds);

  const remoteCount = jobs.filter((j) => j.type === "Remote").length;

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-10">
          <div className="header mb-8">
            <h1 className="text-3xl font-medium text-gray-900">
              Dev Jobs Board
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Find Your Next Frontend Opportunity
            </p>
          </div>
          <StatsBar
            total={jobs.length}
            remoteCount={remoteCount}
            savedCount={savedIds.length}
          />
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            typeFilter={typeFilter}
            onTypeChange={setTypeFilter}
            stackFilter={stackFilter}
            onStackChange={setStackFilter}
          />
          <div className="flex gap-1 mb-5 border-b border-gray-200">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={()=> setActiveTab(t)}
                className={`px-4 py-2 text-sm capitalize transition-colors border-b-2 -mb-px ${activeTab === t ? "border-blue-500 text-gray-900 font-medium" : "border-transparent text-gray-400 hover:text-gray-600"}`}
              >
                {t === "saved" ? `Saved (${savedIds.length})` : `All Jobs`}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {isLoading && (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            )}
            {isError && <ErrorState message={error?.message} />}
            {!isLoading &&
              !isError &&
              (filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={isSaved(job.id)}
                    onToggleSave={toggleSave}
                  />
                ))
              ) : (
                <EmptyState activeTab={activeTab} />
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
