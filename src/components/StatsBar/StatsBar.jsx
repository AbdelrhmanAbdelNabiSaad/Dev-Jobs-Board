
export default function StatsBar({total, remoteCount, savedCount}) {
    const stats = [
      { label: "Total jobs", value: total },
      { label: "Remote", value: remoteCount },
      { label: "Saved", value: savedCount },
    ];

    return <>
        <div className="grid grid-cols-3 gap-3 mb-6">
            {stats.map(stat => (
                <div key={stat.label} className="bg-white rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-medium text-gray-900">{stat.value}</p>
                </div>
            ))}
        </div>
    </>
}