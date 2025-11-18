import React, { createContext, useContext, useEffect, useState } from "react";
import { fetchCompanies } from "../services/api";

const CompaniesContext = createContext();

export function CompaniesProvider({ children }) {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchCompanies()
      .then((data) => mounted && setCompanies(data || []))
      .catch((err) => mounted && setError(err.message || "Failed to load"))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  return (
    <CompaniesContext.Provider value={{ companies, loading, error }}>
      {children}
    </CompaniesContext.Provider>
  );
}

export function useCompaniesContext() {
  return useContext(CompaniesContext);
}
