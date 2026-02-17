import { useState, useEffect, createContext, useContext } from "react";

export type HomeLayout = "classic" | "dashboard" | "feed" | "bento";

interface HomeLayoutContextValue {
  layout: HomeLayout;
  setLayout: (layout: HomeLayout) => void;
}

const HomeLayoutContext = createContext<HomeLayoutContextValue>({
  layout: "classic",
  setLayout: () => {},
});

export function HomeLayoutProvider({ children }: { children: React.ReactNode }) {
  const [layout, setLayoutState] = useState<HomeLayout>(() => {
    return (localStorage.getItem("home_layout") as HomeLayout) || "classic";
  });

  const setLayout = (l: HomeLayout) => {
    setLayoutState(l);
    localStorage.setItem("home_layout", l);
  };

  return (
    <HomeLayoutContext.Provider value={{ layout, setLayout }}>
      {children}
    </HomeLayoutContext.Provider>
  );
}

export const useHomeLayout = () => useContext(HomeLayoutContext);
