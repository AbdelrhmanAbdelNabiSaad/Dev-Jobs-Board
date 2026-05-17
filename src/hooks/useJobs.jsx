import { useQuery } from "@tanstack/react-query";
import { fetchJobs } from "../data/data";

export default function useJobs() {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['jobs'],
        queryFn: fetchJobs,
    });

    return {
        jobs: data ?? [],
        isLoading,
        isError,
        error
    }
}