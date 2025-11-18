import React from "react";

export default function CompanyTable({ companies = [] }) {
  if (!companies.length) {
    return <div className="center">No companies found.</div>;
  }

  return (
    <table style={{ width: "100%", background: "#fff", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th style={{ padding: "10px", textAlign: "left" }}>Name</th>
          <th style={{ padding: "10px", textAlign: "left" }}>Location</th>
          <th style={{ padding: "10px", textAlign: "left" }}>Industry</th>
          <th style={{ padding: "10px", textAlign: "left" }}>Size</th>
        </tr>
      </thead>

      <tbody>
        {companies.map((c) => (
          <tr key={c.id} style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "10px" }}>{c.name}</td>
            <td style={{ padding: "10px" }}>{c.location}</td>
            <td style={{ padding: "10px" }}>{c.industry}</td>
            <td style={{ padding: "10px" }}>{c.size}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
