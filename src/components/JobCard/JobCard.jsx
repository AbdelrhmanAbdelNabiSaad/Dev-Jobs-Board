import { faBookmark, faTag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const COMPANY_COLORS = {
  IB: "bg-blue-50 text-blue-700",
  BF: "bg-green-50 text-green-700",
  VZ: "bg-amber-50 text-amber-700",
  SW: "bg-purple-50 text-purple-700",
  PM: "bg-red-50 text-red-700",
  EL: "bg-teal-50 text-teal-700",
};

const TYPE_BADGE = {
  Remote: "bg-green-50 text-green-700 border-green-200",
  "On-site": "bg-orange-50 text-orange-700 border-orange-200",
  Hybrid: "bg-amber-50 text-amber-700 border-amber-200",
};

export default function JobCard({ job, isSaved, onToggleSave }) {
    console.log(isSaved)
    return (
      <>
        <div
          className={`bg-white rounded-xl border border-gray-100 p-5 transition-all duration-200 hover:translate-y-0.5 hover:shadow-sm ${isSaved ? 'border-l-2 border-l-blue-400 border-gray-100' : 'border-gray-100'}`}
        >
          <div className="flex justify-between items-start gap-3">
            <div className="flex items-start gap-3 flex-1">
              <div
                className={`w-11 h-11 rounded-lg flex items-center justify-center text-sm font-medium ${COMPANY_COLORS[job.companyInitials] || "bg-gray-100 text-gray-600"}`}
              >
                {job.companyInitials}
              </div>
              <div className="text">
                <div className="flex items-start flex-wrap gap-2">
                  <h3 className="text-sm font-medium text-gray-900">
                    {job.title}
                  </h3>
                  {job.isNew && (
                    <span className="text-xs bg-violet-50 text-violet-700 border-violet-200 px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  {job.company} . {job.postedAt}
                </p>
              </div>
            </div>
            <button onClick={() => onToggleSave(job.id)} aria-label={isSaved ? 'Unsaved job' : 'Save Job'} className={`p-1.5 rounded-lg transition-colors ${isSaved ? 'text-blue-500 hover:bg-blue-50' :'text-gray-300 hover:bg-gray-50 hover:text-gray-500'}`}>
                {isSaved ? <FontAwesomeIcon icon={faBookmark} /> : <FontAwesomeIcon icon={faTag} />}
            </button>
          </div>
          <div className="flex items-center gap-2 mt-4 flex-wrap">
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full border ${TYPE_BADGE[job.type]}`}
            >
              {job.type}
            </span>
            {job.stack.map((tech) => (
              <span className="text-sx px-2.5 py-0.5 rounded-full border border-gray-200 text-gray-500 bg-gray-50">
                {tech}
              </span>
            ))}
            <span className="text-xs ml-auto text-gray-400">{job.salary}</span>
          </div>
        </div>
      </>
    );
}
