import React from 'react';

export default function Pagination({ page, pageSize, total, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  
  if (total === 0) return null;

  return (
    <div style={{display:'flex', gap:10, alignItems:'center'}}>
      <button disabled={page <= 1} style={{color:'#000000ff'}} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span>
        Page <strong>{page}</strong> of {totalPages}
      </span>
      <button disabled={page >= totalPages} style={{color:'#000000ff'}} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
