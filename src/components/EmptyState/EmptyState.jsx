import {
  faBookmark,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function EmptyState({ activeTab }) {
  const isSavedTab = activeTab === "saved";

  return (
    <>
      <div className="text-center py-16">
        <div className="text-4xl mb-3">
          {isSavedTab ? (
            <FontAwesomeIcon icon={faBookmark} />
          ) : (
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-700 mb-1">
          {isSavedTab ? "No Saved Jobs Yet" : "No Jobs Found"}
        </h3>
        <p className="text-xs text-gray-400">
          {isSavedTab
            ? "Save jobs by clicking the bookmark icon"
            : "Try adjusting your filters or search query"}
        </p>
      </div>
    </>
  );
}
