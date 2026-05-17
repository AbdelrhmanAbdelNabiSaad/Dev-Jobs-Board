export default function SkeletonCard() {
  return (
    <>
      <div className="bg-white rounded-xl border border-gray-100 p-5 animate-pulse">
        <div className="flex items-start gap-4">
          <div className="skeleton w-11 h-11 rounded-lg bg-gray-200"></div>
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 bg-gray-200 rounded w-2/5"></div>
            <div className="skeleton h-3 bg-gray-200 rounded w-1/4"></div>
          </div>
          <div className="skeleton w-8 h-8 rounded-lg bg-gray-200"></div>
        </div>
        <div className="flex gap-2 mt-4">
          <div className="skeleton h-6 w-20 rounded-full bg-gray-200"></div>
          <div className="skeleton h-6 w-20 rounded-full bg-gray-200"></div>
          <div className="skeleton h-6 w-20 rounded-full bg-gray-200"></div>
        </div>
      </div>
    </>
  );
}
