import { useState } from "react";
import { pageContext } from "./PageContext";

export default function PageContextProvider({
  children,
}: {
  children: React.JSX.Element;
}) {
  const [hasStarted, setHasStarted] = useState(false);

  return (
    <pageContext.Provider value={{ hasStarted, setHasStarted }}>
      {children}
    </pageContext.Provider>
  );
}