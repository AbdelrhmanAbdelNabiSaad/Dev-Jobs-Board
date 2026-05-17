import { useMemo, useState } from "react";



export default function useFilter(jobs, savedIds) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [stackFilter, setStackFilter] = useState('All');
    const [activeTab, setActiveTab] = useState('all');

    const filteredJobs = useMemo(() => {
        return jobs.filter(job => {
    
            if (activeTab === 'saved' && !savedIds.includes(job.id)) return false;

            if (typeFilter !== 'All' && job.type !== typeFilter) return false;

            if (stackFilter !== 'All' && !job.stack.includes(stackFilter)) return false;

            if (search) {
                const q = search.toLowerCase();

                const matchesTitle = job.title.toLowerCase().includes(q);

                const matchesCompany = job.company.toLowerCase().includes(q);

                const matchesStack = job.stack.join(' ').toLowerCase().includes(q);

                if (!matchesTitle && !matchesCompany && !matchesStack) return false;
            }

            return true;
            
        }, [jobs, savedIds, search, typeFilter, stackFilter, activeTab]);
    })

    return {
        search, setSearch,
        typeFilter, setTypeFilter,
        stackFilter, setStackFilter,
        activeTab, setActiveTab,
        filteredJobs,
    };

}