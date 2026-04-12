import React, { createContext } from "react";

interface PageContextProps {
    hasStarted: boolean,
    setHasStarted: React.Dispatch<React.SetStateAction<boolean>>
}

export const pageContext = createContext<PageContextProps | null>(null);
