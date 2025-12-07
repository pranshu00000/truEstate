# Architecture Documentation

## Backend Architecture

### Overview
The backend follows a layered MVC architecture with clear separation of concerns:

**Layers:**
1. **Routes Layer** (`src/routes/`) - Defines API endpoints and maps them to controllers
2. **Controllers Layer** (`src/controllers/`) - Handles HTTP requests/responses and error handling
3. **Services Layer** (`src/services/`) - Contains business logic and database operations
4. **Models Layer** (`src/models/`) - Defines MongoDB schemas and data models
5. **Utils Layer** (`src/utils/`) - Utility functions like CSV importer

### Key Components

**Transaction Model** (`src/models/Transaction.js`)
- Defines schema for transaction documents with fields: transactionId, date, customerName, phoneNumber, email, address, customerRegion, age, gender, productCategory, quantity, pricePerUnit, totalAmount, paymentMethod, employeeName
- Creates text index on customerName and phoneNumber for efficient search
- Exports Mongoose model for database operations

**Transactions Service** (`src/services/transactionsService.js`)
- `buildQueryFromParams()`: Constructs MongoDB filter object from query parameters
- `queryTransactions()`: Main query function that handles filtering, sorting, pagination
- Implements text search using `$text` operator
- Supports multi-value filters using `$in` operator
- Handles range queries for age and date using `$gte`/`$lte`
- Returns paginated results with total count

**Transactions Controller** (`src/controllers/transactionsController.js`)
- `getTransactions()`: Handles GET /api/transactions endpoint
- Delegates to service layer for business logic
- Handles errors and returns appropriate HTTP responses

**Server Entry Point** (`src/index.js`)
- Initializes Express app with CORS and JSON middleware
- Connects to MongoDB using Mongoose
- Registers API routes
- Implements health check endpoint for monitoring
- Includes keep-alive mechanism for Render free tier (pings every 14 minutes)

### API Endpoints

```
GET /api/transactions
Query Parameters:
  - search: string (text search)
  - regions: comma-separated string
  - genders: comma-separated string
  - minAge, maxAge: numbers
  - productCategories: comma-separated string
  - paymentMethods: comma-separated string
  - dateFrom, dateTo: ISO date strings
  - sortBy: 'date' | 'quantity' | 'customerName'
  - sortDir: 'asc' | 'desc'
  - page: number (default: 1)
  - pageSize: number (default: 10, max: 100)

Response:
  {
    data: Transaction[],
    page: number,
    pageSize: number,
    total: number
  }

GET /health
Response: "ok"
```

## Frontend Architecture

### Overview
The frontend is a React single-page application built with Vite, following a component-based architecture with centralized state management and URL-based state persistence.

### Component Structure

**App Component** (`src/App.jsx`)
- Root component managing global state
- Maintains filter/search/sort/pagination parameters
- Syncs state with URL query parameters
- Fetches data from API when parameters change
- Orchestrates child components

**Components:**

1. **SearchBar** (`src/components/SearchBar.jsx`)
   - Controlled input for search queries
   - Syncs with URL parameters
   - Triggers search on form submit

2. **FilterPanel** (`src/components/FilterPanel.jsx`)
   - Sidebar with all filter controls
   - Multi-select checkboxes for regions, genders, categories, payment methods
   - Range inputs for age and date
   - Calls onChange callback to update parent state

3. **Sorting** (`src/components/Sorting.jsx`)
   - Dropdown controls for sort field and direction
   - Updates parent state on change

4. **TransactionsTable** (`src/components/TransactionsTable.jsx`)
   - Displays transaction data in tabular format
   - Responsive table with sticky header
   - Shows all transaction fields

5. **Pagination** (`src/components/Pagination.jsx`)
   - Previous/Next navigation buttons
   - Displays current page and total pages
   - Disables buttons at boundaries

**Services:**

**API Service** (`src/services/api.js`)
- Axios instance configured with base URL
- `fetchTransactions()`: Makes GET request to backend with query params
- Returns promise with response data

**Utilities:**

**Query Helpers** (`src/utils/queryHelpers.js`)
- `readQuery()`: Parses URL query string to object
- `writeQuery()`: Updates URL with new query parameters
- Uses query-string library for parsing/stringifying

### State Management

State is managed at the App component level and flows down through props. URL query parameters serve as the source of truth for application state, enabling:
- Shareable filtered/sorted views
- Browser back/forward navigation
- Bookmark-able states
- Deep linking to specific views

### Data Flow

```
User Interaction
    ↓
Component Event Handler
    ↓
Update App State (via onChange callbacks)
    ↓
Update URL Query Parameters
    ↓
Trigger useEffect (params dependency)
    ↓
API Request to Backend
    ↓
Update Data State
    ↓
Re-render Components with New Data
```

## Folder Structure

```
TruEstate/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── transactionsController.js
│   │   ├── models/
│   │   │   └── Transaction.js
│   │   ├── routes/
│   │   │   └── transactions.js
│   │   ├── services/
│   │   │   └── transactionsService.js
│   │   ├── utils/
│   │   │   └── csvImporter.js
│   │   └── index.js
│   ├── data/
│   │   └── transactions.csv
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterPanel.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Sorting.jsx
│   │   │   └── TransactionsTable.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── queryHelpers.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env
├── docs/
│   └── architecture.md
├── .gitignore
└── README.md
```

## Module Responsibilities

### Backend Modules

**Routes** (`src/routes/transactions.js`)
- Define API endpoint structure
- Map HTTP methods to controller functions
- Export router for use in main app

**Controllers** (`src/controllers/transactionsController.js`)
- Handle HTTP request/response cycle
- Extract query parameters from request
- Call service layer for business logic
- Format responses and handle errors
- Return appropriate HTTP status codes

**Services** (`src/services/transactionsService.js`)
- Implement core business logic
- Build database queries from parameters
- Execute database operations
- Transform and aggregate data
- Return structured results

**Models** (`src/models/Transaction.js`)
- Define data schema and validation rules
- Create database indexes for performance
- Provide interface to database collections
- Encapsulate data access logic

**Utils** (`src/utils/csvImporter.js`)
- Import CSV data into MongoDB
- Parse CSV files and transform data
- Handle data validation and error logging
- Batch insert operations for efficiency

### Frontend Modules

**App** (`src/App.jsx`)
- Application entry point and state container
- Coordinate data fetching and state updates
- Manage URL synchronization
- Compose child components

**Components** (`src/components/`)
- Reusable UI elements
- Receive data via props
- Emit events via callbacks
- Maintain local UI state only

**Services** (`src/services/api.js`)
- Abstract API communication
- Configure HTTP client
- Handle request/response transformation
- Centralize API endpoint definitions

**Utils** (`src/utils/queryHelpers.js`)
- URL query parameter management
- State serialization/deserialization
- Browser history integration
