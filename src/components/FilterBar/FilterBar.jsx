const TYPE_OPTIONS = ["All", "Remote", "On-site", "Hybrid"];
const STACK_OPTIONS = ["All", "React", "Vue", "Next.js", "TypeScript"];

export default function FilterBar({
  search,
  onSearchChange,
  typeFilter,
  onTypeChange,
  stackFilter,
  onStackChange,
}) {
  return (
    <>
      <div className="space-y-3 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
          placeholder="Search by title, company or skill...."
        />
        <div className="flex items-center flex-wrap gap-2">
          <span className="text-xs text-gray-400 uppercase tracking-wide">
            Type:
          </span>
          {TYPE_OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => onTypeChange(option)}
              className={`px-3 py-1 text-xs rounded-full border transition-all ${typeFilter === option ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"}`}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="flex items-center flex-wrap gap-2">
          <span className="text-xs text-gray-400 uppercase tracking-wide">
            Stack:
          </span>
          {STACK_OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => onStackChange(option)}
              className={`px-3 py-1 text-xs rounded-full border transition-all ${stackFilter === option ? "bg-violet-600 text-white border-violet-600" : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
