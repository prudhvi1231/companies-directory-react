import React from "react";

export default function Pagination({ page, totalPages, setPage }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
      <button
        className="btn"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span style={{ fontSize: "14px" }}>
        Page {page} of {totalPages}
      </span>

      <button
        className="btn"
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
