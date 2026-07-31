import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../utils/api";
import { defaultPortfolio } from "../data/defaultPortfolio";

const PortfolioContext = createContext(null);

const mergeWithDefaults = (incoming = {}) => ({
  ...defaultPortfolio,
  ...incoming,
  profile: {
    ...defaultPortfolio.profile,
    ...(incoming.profile || {}),
    education: {
      ...defaultPortfolio.profile.education,
      ...(incoming.profile?.education || {}),
    },
  },
  projects: {
    ...defaultPortfolio.projects,
    ...(incoming.projects || {}),
    featured: {
      ...defaultPortfolio.projects.featured,
      ...(incoming.projects?.featured || {}),
    },
  },
  animations: {
    ...defaultPortfolio.animations,
    ...(incoming.animations || {}),
  },
});

export const PortfolioProvider = ({ children }) => {
  const [content, setContentState] = useState(defaultPortfolio);
  const [loading, setLoading] = useState(true);

  const setContent = (next) => setContentState(mergeWithDefaults(next));

  const refreshPortfolio = async () => {
    try {
      const response = await api.get("/portfolio");
      setContent(response.data.data);
      return response.data.data;
    } catch {
      return defaultPortfolio;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshPortfolio();
  }, []);

  const value = useMemo(
    () => ({ content, loading, setContent, refreshPortfolio }),
    [content, loading]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return context;
};
