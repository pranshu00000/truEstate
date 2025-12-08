import React, { useEffect, useState } from 'react';
import { fetchTransactions } from './services/api';
import { readQuery, writeQuery } from './utils/queryHelpers';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import TransactionsTable from './components/TransactionsTable';
import Sorting from './components/Sorting';
import Pagination from './components/Pagination';
import './App.css';

export default function App() {
  const initialQuery = readQuery();
  const [params, setParams] = useState({
    search: initialQuery.search || '',
    regions: initialQuery.regions ? initialQuery.regions.split(',') : [],
    genders: initialQuery.genders ? initialQuery.genders.split(',') : [],
    minAge: initialQuery.minAge || '',
    maxAge: initialQuery.maxAge || '',
    productCategories: initialQuery.productCategories ? initialQuery.productCategories.split(',') : [],
    paymentMethods: initialQuery.paymentMethods ? initialQuery.paymentMethods.split(',') : [],
    tags: initialQuery.tags ? initialQuery.tags.split(',') : [],
    dateFrom: initialQuery.dateFrom || '',
    dateTo: initialQuery.dateTo || '',
    sortBy: initialQuery.sortBy || 'date',
    sortDir: initialQuery.sortDir || 'desc',
    page: Number(initialQuery.page) || 1,
    pageSize: 10
  });

  const [data, setData] = useState({ data: [], total: 0, page: 1, pageSize: 10 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = { ...params };
    if (q.regions?.length) q.regions = q.regions.join(',');
    if (q.genders?.length) q.genders = q.genders.join(',');
    if (q.productCategories?.length) q.productCategories = q.productCategories.join(',');
    if (q.paymentMethods?.length) q.paymentMethods = q.paymentMethods.join(',');
    if (q.tags?.length) q.tags = q.tags.join(',');
    
    writeQuery(q);

    setLoading(true);
    fetchTransactions(q)
      .then(res => setData(res))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [params]);

  function updateFields(changes) {
    setParams(p => ({ ...p, ...changes, page: 1 }));
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h3>Vault</h3>
        <FilterPanel filters={params} onChange={updateFields} />
      </aside>

      <main className="main-content">
        <header className="header">
          <h1>Sales Management System</h1>
          <SearchBar initial={params.search} onSearch={(v)=>updateFields({ search: v })} />
        </header>

        <section className="content-area">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
             {/* Stats could go here if needed, for now just sorting */}
             <div style={{fontSize: '0.9rem', color: '#666'}}>
               Total: <strong>{data.total}</strong> results
             </div>
             <Sorting sortBy={params.sortBy} sortDir={params.sortDir} onChange={(s) => updateFields(s)} />
          </div>

          <div className="table-container">
            <div className="table-scroll">
              {loading ? <div style={{padding: 20}}>Loading...</div> : <TransactionsTable items={data.data} />}
            </div>
            
            <div className="pagination">
              <Pagination page={data.page || params.page} pageSize={params.pageSize} total={data.total || 0} onChange={(p) => setParams(pv => ({ ...pv, page: p }))} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
