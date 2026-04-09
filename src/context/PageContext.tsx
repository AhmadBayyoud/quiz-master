import React, { createContext } from "react";

interface PageContextProps {
    currentPage: number,
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

export const pageContext = createContext<PageContextProps | null>(null);
