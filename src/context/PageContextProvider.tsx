import { useState } from "react";
import { pageContext } from "./PageContext";

export default function PageContextProvider({
  children,
}: {
  children: React.JSX.Element;
}) {
  const [currentPage, setCurrentPage] = useState(0);

  return (
    <pageContext.Provider value={{ currentPage, setCurrentPage }}>
      {children}
    </pageContext.Provider>
  );
}