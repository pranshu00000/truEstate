import React from 'react';

const REGIONS = ['East', 'West', 'North', 'South', 'Central'];
const GENDERS = ['Male', 'Female'];
const CATEGORIES = ['Clothing', 'Electronics', 'Beauty', 'Home', 'Sports']; 
const TAGS = ['Promotion', 'Bulk', 'Sale', 'New', 'Urgent'];
const PAYMENTS = ['UPI', 'Credit Card', 'Debit Card', 'Cash', 'Wallet', 'Net Banking'];

export default function FilterPanel({ filters, onChange }) {
  const toggle = (field, value) => {
    const current = filters[field] || [];
    const newVals = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    onChange({ [field]: newVals });
  };

  const isChecked = (field, value) => (filters[field] || []).includes(value);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      
      <div className="filter-group">
        <label>Customer Region</label>
        <div style={{display:'flex', flexDirection:'column', gap:6}}>
          {REGIONS.map(r => (
            <label key={r} style={{display:'flex', alignItems:'center', gap:8, fontWeight:400, fontSize:'0.9rem'}}>
              <input type="checkbox" checked={isChecked('regions', r)} onChange={() => toggle('regions', r)} style={{width:'auto'}} />
              {r}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Gender</label>
        <div style={{display:'flex', flexDirection:'column', gap:6}}>
          {GENDERS.map(g => (
            <label key={g} style={{display:'flex', alignItems:'center', gap:8, fontWeight:400, fontSize:'0.9rem'}}>
              <input type="checkbox" checked={isChecked('genders', g)} onChange={() => toggle('genders', g)} style={{width:'auto'}} />
              {g}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Age Range</label>
        <div style={{display:'flex', gap:8}}>
          <input type="number" placeholder="Min" value={filters.minAge || ''} onChange={e => onChange({ minAge: e.target.value })} />
          <input type="number" placeholder="Max" value={filters.maxAge || ''} onChange={e => onChange({ maxAge: e.target.value })} />
        </div>
      </div>

      <div className="filter-group">
        <label>Product Category</label>
        <div style={{display:'flex', flexDirection:'column', gap:6}}>
          {CATEGORIES.map(c => (
            <label key={c} style={{display:'flex', alignItems:'center', gap:8, fontWeight:400, fontSize:'0.9rem'}}>
              <input type="checkbox" checked={isChecked('productCategories', c)} onChange={() => toggle('productCategories', c)} style={{width:'auto'}} />
              {c}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Tags</label>
        <div style={{display:'flex', flexDirection:'column', gap:6}}>
          {TAGS.map(t => (
            <label key={t} style={{display:'flex', alignItems:'center', gap:8, fontWeight:400, fontSize:'0.9rem'}}>
              <input type="checkbox" checked={isChecked('tags', t)} onChange={() => toggle('tags', t)} style={{width:'auto'}} />
              {t}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Payment Method</label>
        <div style={{display:'flex', flexDirection:'column', gap:6}}>
          {PAYMENTS.map(p => (
            <label key={p} style={{display:'flex', alignItems:'center', gap:8, fontWeight:400, fontSize:'0.9rem'}}>
              <input type="checkbox" checked={isChecked('paymentMethods', p)} onChange={() => toggle('paymentMethods', p)} style={{width:'auto'}} />
              {p}
            </label>
          ))}
        </div>
      </div>
      
       <div className="filter-group">
        <label>Date Range</label>
        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          <input type="date" value={filters.dateFrom || ''} onChange={e => onChange({ dateFrom: e.target.value })} />
          <input type="date" value={filters.dateTo || ''} onChange={e => onChange({ dateTo: e.target.value })} />
        </div>
      </div>

    </div>
  );
}
