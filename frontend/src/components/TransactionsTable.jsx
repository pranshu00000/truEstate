import React from 'react';

export default function TransactionsTable({ items }) {
  if (!items.length) {
    return <div style={{padding: 32, textAlign:'center', color:'#666'}}>No transactions found.</div>
  }
  
  return (
    <table className="transactions-table">
      <thead>
        <tr>
          <th>Transaction ID</th>
          <th>Date</th>
          <th>Customer Name</th>
          <th>Phone</th>
          <th>Gender</th>
          <th>Age</th>
          <th>Region</th>
          <th>Product</th>
          <th>Category</th>
          <th>Qty</th>
          <th>Total Amt</th>
          <th>Status</th>
          <th>Employee</th>
        </tr>
      </thead>
      <tbody>
        {items.map(it => (
          <tr key={it._id}>
            <td>{it.transactionId}</td>
            <td>{new Date(it.date).toLocaleDateString()}</td>
            <td>{it.customerName}</td>
            <td>{it.phoneNumber}</td>
            <td>{it.gender}</td>
            <td>{it.age}</td>
            <td>{it.customerRegion}</td>
            <td>{it.productName}</td>
            <td>{it.productCategory}</td>
            <td>{it.quantity}</td>
            <td>₹{it.totalAmount}</td>
            <td>
               <span style={{
                 padding:'4px 8px', 
                 borderRadius:12, 
                 background: it.orderStatus === 'Completed' ? '#e6f4ea' : it.orderStatus === 'Cancelled' ? '#fce8e6' : '#fff3e0',
                 color: it.orderStatus === 'Completed' ? '#1e8e3e' : it.orderStatus === 'Cancelled' ? '#d93025' : '#e37400',
                 fontSize: '0.8rem',
                 fontWeight: 500
               }}>
                 {it.orderStatus}
               </span>
            </td>
            <td>{it.employeeName}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
