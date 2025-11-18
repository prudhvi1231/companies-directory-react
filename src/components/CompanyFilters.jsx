import React from "react";

export default function CompanyFilters({
  query, setQuery,
  location, setLocation,
  industry, setIndustry,
  locations = [], industries = []
}) {
  return (
    <div style={{display:'flex', gap:10, flexWrap:'wrap', alignItems:'center', marginBottom:12}}>
      <input placeholder="Search name..." value={query} onChange={(e)=>setQuery(e.target.value)} style={{padding:8, borderRadius:6, border:'1px solid #ccc'}} />
      <select value={location} onChange={(e)=>setLocation(e.target.value)} style={{padding:8,borderRadius:6}}>
        <option value="">All locations</option>
        {locations.map(l => <option key={l} value={l}>{l}</option>)}
      </select>
      <select value={industry} onChange={(e)=>setIndustry(e.target.value)} style={{padding:8,borderRadius:6}}>
        <option value="">All industries</option>
        {industries.map(i => <option key={i} value={i}>{i}</option>)}
      </select>
    </div>
  );
}
