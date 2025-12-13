import { useState } from "react";
import type { SortOption } from "../types/sort.types";

export const useSort = () => {
  const [sortBy, setSortBy] = useState<SortOption>("none");

  const updateSort = (newSort: SortOption) => {
    setSortBy(newSort);
  };

  const resetSort = () => {
    setSortBy("none");
  };

  return { sortBy, updateSort, resetSort };
};
