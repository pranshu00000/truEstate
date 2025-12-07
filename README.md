# TruEstate - Sales Management System

A full-stack sales transaction management system with advanced search, filtering, sorting, and pagination capabilities. Built with React frontend and Node.js/Express backend with MongoDB database.

## Tech Stack

**Frontend:** React, Vite, Axios, Query-String  
**Backend:** Node.js, Express, MongoDB, Mongoose  
**Database:** MongoDB Atlas  
**Deployment:** Render (Backend), Vercel/Netlify (Frontend)

## Search Implementation Summary

The search functionality uses MongoDB's text indexing for efficient full-text search across customer names and phone numbers. A compound text index is created on `customerName` and `phoneNumber` fields in the Transaction model. When a search query is provided, the backend constructs a `$text` query with `$search` operator, allowing users to search for transactions by customer name or phone number. The search is case-insensitive and supports partial matching through MongoDB's text search capabilities.

## Filter Implementation Summary

Filters are implemented using MongoDB query operators with support for multiple criteria:
- **Region & Gender:** Multi-select checkboxes using `$in` operator for array matching
- **Age Range:** Numeric range filters using `$gte` and `$lte` operators
- **Product Categories:** Multi-select using `$in` operator
- **Payment Methods:** Multi-select using `$in` operator  
- **Date Range:** Date filters using `$gte` and `$lte` operators on the date field

All filters are combined in a single MongoDB query object and applied simultaneously. The frontend maintains filter state and syncs with URL query parameters for shareable filtered views.

## Sorting Implementation Summary

Sorting is implemented with support for three fields: date (default), quantity, and customer name. The backend maps sort parameters to MongoDB sort objects with configurable sort direction (ascending/descending). The default sort is by date in descending order (newest first). Users can change sort field and direction through a dropdown in the UI, which updates the query parameters and triggers a new data fetch.

## Pagination Implementation Summary

Server-side pagination is implemented to handle large datasets efficiently. The backend accepts `page` and `pageSize` parameters (default: page 1, 10 items per page, max 100 items). Using MongoDB's `skip()` and `limit()` methods, only the requested page of data is fetched. The backend returns total count alongside paginated data, enabling the frontend to calculate total pages and display Previous/Next navigation buttons. Page state is maintained in URL query parameters for direct navigation to specific pages.

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account or local MongoDB instance

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` file with:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=4001
   ```
4. Import CSV data: `node src/utils/csvImporter.js data/transactions.csv`
5. Start server: `npm start`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Create `.env` file with:
   ```
   VITE_API_URL=http://localhost:4001/api
   ```
4. Start development server: `npm run dev`
5. Open browser at `http://localhost:5173`

### Production Deployment
- Backend: Deploy to Render with MongoDB Atlas connection
- Frontend: Build with `npm run build` and deploy to Vercel/Netlify
- Update `VITE_API_URL` in frontend to production backend URL
