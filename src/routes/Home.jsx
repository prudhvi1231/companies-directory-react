import React, { useMemo, useState } from "react";
import { useCompaniesContext } from "../context/CompaniesContext";
import CompanyFilters from "../components/CompanyFilters";
import CompanyTable from "../components/CompanyTable";
import CompanyCard from "../components/CompanyCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

export default function Home() {
  const { companies, loading, error } = useCompaniesContext();

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [view, setView] = useState("table"); // table or cards
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const locations = [...new Set(companies.map(c => c.location))];
  const industries = [...new Set(companies.map(c => c.industry))];

  const filtered = useMemo(() => {
    let list = companies;

    if (query) {
      list = list.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (location) {
      list = list.filter((c) => c.location === location);
    }

    if (industry) {
      list = list.filter((c) => c.industry === industry);
    }

    return list;
  }, [companies, query, location, industry]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  if (loading) return <Loader />;
  if (error) return <div style={{color:'red'}}>{error}</div>;

  return (
    <div>
      {/* Top Filters */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <CompanyFilters
          query={query}
          setQuery={setQuery}
          location={location}
          setLocation={setLocation}
          industry={industry}
          setIndustry={setIndustry}
          locations={locations}
          industries={industries}
        />

        <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
          <button className="btn" onClick={() => setView("table")}>Table</button>
          <button className="btn" onClick={() => setView("cards")}>Cards</button>
        </div>
      </div>

      {/* Display Data */}
      {view === "table" ? (
        <CompanyTable companies={pageData} />
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "12px",
          marginTop: "12px"
        }}>
          {pageData.map(c => (
            <CompanyCard key={c.id} company={c} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}
