import React from "react";

export default function CompanyCard({ company }) {
  return (
    <div style={{
      background: "#fff",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #e5e5e5"
    }}>
      <h3>{company.name}</h3>
      <p style={{ fontSize: "14px", color: "#666" }}>
        {company.location} — {company.industry}
      </p>
      <p style={{ marginTop: "6px" }}>Size: {company.size}</p>
    </div>
  );
}
