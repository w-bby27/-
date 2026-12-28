"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { EMPTY_FILTERS, readFilters, writeFilters, type Filters } from "@/lib/search";

/** Filter state that is kept in the address, so a filtered list can be shared. */
export function useFilters() {
  const params = useSearchParams();
  const address = params.toString();
  const [filters, setFilters] = useState(() => readFilters(params));
  const [seen, setSeen] = useState(address);
  const [written, setWritten] = useState(address);

  // The address changed through a link or the back button: follow it.
  if (address !== seen) {
    setSeen(address);
    if (address !== written) {
      setWritten(address);
      setFilters(readFilters(params));
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = writeFilters(filters);
      if (next === writeFilters(readFilters(new URLSearchParams(window.location.search)))) return;
      setWritten(next);
      window.history.replaceState(null, "", next ? `?${next}` : window.location.pathname);
    }, 250);
    return () => clearTimeout(timer);
  }, [filters]);

  return {
    filters,
    change: (changes: Partial<Filters>) => setFilters((current) => ({ ...current, ...changes })),
    clear: () => setFilters(EMPTY_FILTERS),
    active: writeFilters(filters) !== "",
  };
}
