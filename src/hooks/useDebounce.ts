import { useEffect, useState } from "react";

export default function useDebounce(query: string, delay: number = 500) {
    const [debouncedQuery, setDebouncedQuery] = useState(query);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query);
        }, delay);


        return () => {
            clearTimeout(timer);
        }
    }, [query, delay]);


    return debouncedQuery;
}