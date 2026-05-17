import { useState } from "react";


export default function useSavedJobs() {

    const [savedIds, setSavedIds] = useState(() => {
        const stored = localStorage.getItem('Saved_Jobs')
        return stored ? JSON.parse(stored) : []
    })

    const toggleSave = (jobId) => {
        setSavedIds((prev) => {
            const isAlreadySaved = prev.includes(jobId);

            const updated = isAlreadySaved ? prev.filter(id => id !== jobId) : [...prev, jobId];

            localStorage.setItem('Saved_Jobs', JSON.stringify(updated));

            return updated;

        })
    }

    const isSaved = (jobId) => savedIds.includes(jobId);

    return { savedIds, toggleSave, isSaved };


}