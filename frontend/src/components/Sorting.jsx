import React from 'react';

export default function Sorting({ sortBy, sortDir, onChange }) {
  return (
    <div className="sorting-controls">
      <label>Sort By:</label>
      <select style={{color:'#000000ff'}} value={sortBy} onChange={e => onChange({ sortBy: e.target.value, sortDir })}>
        <option style={{color:'#000000ff'}} value="date">Date</option>
        <option style={{color:'#000000ff'}} value="quantity">Quantity</option>
        <option style={{color:'#000000ff'}} value="customerName">Customer Name</option>
      </select>

      <select style={{color:'#000000ff'}} value={sortDir} onChange={e => onChange({ sortBy, sortDir: e.target.value })}>
        <option style={{color:'#000000ff'}} value="desc">Newest / High-Low / Z-A</option>
        <option style={{color:'#000000ff'}} value="asc">Oldest / Low-High / A-Z</option>
      </select>
    </div>
  );
}
