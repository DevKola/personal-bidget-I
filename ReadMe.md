# Personal Budget I - Envelope Budgeting System

A RESTful API for managing personal budgets using the envelope budgeting method. This application allows users to create budget envelopes, allocate funds, transfer money between envelopes, and track available funds.

##  Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Application Flow](#application-flow)
- [API Endpoints](#api-endpoints)
- [Installation](#installation)
- [Usage](#usage)
- [Error Handling](#error-handling)

##  Overview

This application implements the envelope budgeting system where users start with a total amount of money ($50,000 by default) and can create "envelopes" for different budget categories. Each envelope holds a specific amount of money, and the application tracks the remaining available funds.

##  Features

-  Create budget envelopes with custom titles and amounts
-  View all budget envelopes and available funds
-  Retrieve individual envelope details
-  Update existing envelopes
-  Delete envelopes (returns funds to available amount)
-  Transfer funds between envelopes
-  Budget validation middleware
-  Real-time tracking of total budget and available amount

##  Technology Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js v5
- **Dependencies**:
  - `express` - Web framework
  - `body-parser` - Request body parsing
  - `cors` - Cross-origin resource sharing
  - `uuid` - Unique identifier generation
- **Dev Dependencies**:
  - `typescript` - Type safety
  - `ts-node` - TypeScript execution
  - `nodemon` - Auto-restart during development

##  Project Structure

```
Personal Budget I/
├── src/
│   ├── server.ts                 # Entry point - starts the server
│   ├── app.ts                    # Express app configuration & middleware
│   ├── app/
│   │   ├── api.ts                # API router aggregation
│   │   ├── db.ts                 # In-memory database & business logic
│   │   └── envelopes/
│   │       └── envelopes.ts      # Envelope routes & handlers
│   ├── middlewares/
│   │   └── validateBudget.ts     # Budget validation middleware
│   └── types/
│       └── index.types.ts        # TypeScript type definitions
├── package.json
├── tsconfig.json
└── ReadMe.md
```

##  Application Flow

### 1. **Server Initialization** (`server.ts`)
```
server.ts → Imports app from app.ts → Starts Express server on port 3000
```

### 2. **App Configuration** (`app.ts`)
```
- Initialize Express app
- Configure CORS (allows localhost:3000)
- Setup body-parser for JSON and URL-encoded data
- Mount API router at /api prefix
- Export configured app
```

### 3. **Routing Layer** (`api.ts`)
```
/api → apiRouter → /envelopes → envelopesRouter
```

### 4. **Request Flow for Each Endpoint**

#### Creating a Budget Envelope:
```
POST /api/envelopes
    ↓
[validateBudget middleware]
    ↓ (validates title, budget, and available funds)
[Route Handler]
    ↓
[envelopeServices.createBudget()]
    ↓
- Generates UUID
- Adds budget to TOTAL_BUDGET
- Subtracts from TOTAL_AMOUNT
- Stores in envelopes array
    ↓
Returns: Created envelope + updated available amount
```

#### Getting All Envelopes:
```
GET /api/envelopes
    ↓
[Route Handler]
    ↓
[envelopeServices.getAllBudgets()]
    ↓
Returns: All envelopes + available amount
```

#### Getting Single Envelope:
```
GET /api/envelopes/:id
    ↓
[Route Handler - validates id]
    ↓
[envelopeServices.getBudgetById(id)]
    ↓
Returns: Specific envelope + available amount (or 404)
```

#### Updating an Envelope:
```
PUT /api/envelopes/:id
    ↓
[validateBudget middleware]
    ↓
[Route Handler - validates id, title, budget]
    ↓
[envelopeServices.updateBudget(id, data)]
    ↓
- Calculates budget difference
- Checks if sufficient funds available
- Updates TOTAL_AMOUNT and TOTAL_BUDGET
- Updates envelope in array
    ↓
Returns: Updated envelope + available amount (or 404/400)
```

#### Deleting an Envelope:
```
DELETE /api/envelopes/:id
    ↓
[Route Handler - validates id]
    ↓
[envelopeServices.deleteBudget(id)]
    ↓
- Finds envelope
- Returns budget to TOTAL_AMOUNT
- Subtracts from TOTAL_BUDGET
- Removes from array
    ↓
Returns: Success message + available amount (or 404)
```

#### Transferring Between Envelopes:
```
POST /api/envelopes/transfer
    ↓
[Route Handler - validates fromId, toId, amount]
    ↓
[envelopeServices.transferBudget(fromId, toId, amount)]
    ↓
- Validates both envelopes exist
- Checks source has sufficient funds
- Subtracts from source envelope
- Adds to destination envelope
- (Does NOT affect TOTAL_AMOUNT - money stays allocated)
    ↓
Returns: Updated destination envelope + available amount (or 400)
```

### 5. **Data Management** (`db.ts`)

The application uses in-memory storage with two key variables:
- `TOTAL_AMOUNT`: Unallocated funds available (starts at $50,000)
- `TOTAL_BUDGET`: Total funds allocated across all envelopes
- `envelopes[]`: Array storing all budget envelopes

### 6. **Middleware Flow** (`validateBudget.ts`)

```
Request → validateBudget middleware
    ↓
Checks:
  1. Title is a string
  2. Budget is a positive number
  3. Budget doesn't exceed TOTAL_AMOUNT
    ↓
Valid? → next() → Continue to route handler
Invalid? → Return 400 error
```

## 🔌 API Endpoints

### Base URL: `http://localhost:3000/api`

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/envelopes` | Get all envelopes | - | `{ data: [...], availableAmount: number }` |
| POST | `/envelopes` | Create new envelope | `{ title: string, budget: number }` | `{ message: string, data: [...], availableAmount: number }` |
| GET | `/envelopes/:id` | Get envelope by ID | - | `{ data: {...}, availableAmount: number }` |
| PUT | `/envelopes/:id` | Update envelope | `{ title: string, budget: number }` | `{ message: string, data: {...}, availableAmount: number }` |
| DELETE | `/envelopes/:id` | Delete envelope | - | `{ message: string, availableAmount: number }` |
| POST | `/envelopes/transfer` | Transfer between envelopes | `{ fromId: string, toId: string, amount: number }` | `{ message: string, data: {...}, availableAmount: number }` |

### Example Requests:

#### Create Envelope
```bash
POST /api/envelopes
{
  "title": "Groceries",
  "budget": 500
}
```

#### Transfer Funds
```bash
POST /api/envelopes/transfer
{
  "fromId": "uuid-1",
  "toId": "uuid-2",
  "amount": 100
}
```

##  Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd "Personal Budget I"
```

2. **Install dependencies**
```bash
npm install
```

3. **Build the project**
```bash
npm run build
```

##  Usage

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

##  Error Handling

The application includes comprehensive error handling:

| Status Code | Description |
|-------------|-------------|
| 200 | Successful operation |
| 201 | Resource created successfully |
| 400 | Bad request (invalid data, insufficient funds) |
| 404 | Resource not found |

### Common Error Responses:

- **Missing required fields**: `{ message: 'Title and budget are required' }`
- **Invalid data types**: `{ message: 'Invalid title or budget. Title must be a string and budget must be a positive number.' }`
- **Insufficient funds**: `{ message: 'Budget exceeds the total available amount of 50000.' }`
- **Not found**: `{ message: 'Budget not found' }`
- **Transfer failure**: `{ message: 'Failed to transfer budget. Check if the source and destination budgets exist and if there are sufficient funds.' }`

##  Data Flow Diagram

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       ↓
┌─────────────────────┐
│   Express Server    │
│   (app.ts)          │
│   - CORS            │
│   - Body Parser     │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│   API Router        │
│   /api              │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│ Envelopes Router    │
│ /api/envelopes      │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│ Validate Middleware │
│ (if POST/PUT)       │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│  Route Handlers     │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│ Envelope Services   │
│ (db.ts)             │
│ - CRUD operations   │
│ - Budget tracking   │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│ In-Memory Storage   │
│ - envelopes[]       │
│ - TOTAL_AMOUNT      │
│ - TOTAL_BUDGET      │
└─────────────────────┘
```

##  Testing the API

You can test the API using tools like:
- **Postman**
- **cURL**
- **Thunder Client** (VS Code extension)
- **REST Client** (VS Code extension)

### Example cURL Commands:

```bash
# Get all envelopes
curl http://localhost:3000/api/envelopes

# Create an envelope
curl -X POST http://localhost:3000/api/envelopes \
  -H "Content-Type: application/json" \
  -d '{"title":"Groceries","budget":500}'

# Update an envelope
curl -X PUT http://localhost:3000/api/envelopes/<id> \
  -H "Content-Type: application/json" \
  -d '{"title":"Groceries","budget":600}'

# Delete an envelope
curl -X DELETE http://localhost:3000/api/envelopes/<id>

# Transfer between envelopes
curl -X POST http://localhost:3000/api/envelopes/transfer \
  -H "Content-Type: application/json" \
  -d '{"fromId":"uuid-1","toId":"uuid-2","amount":100}'
```

##  Notes

- **In-Memory Storage**: Data is stored in memory and will be lost when the server restarts
- **Initial Budget**: The application starts with $50,000 available
- **Budget Tracking**: All operations automatically update `TOTAL_AMOUNT` and `TOTAL_BUDGET`
- **UUID Generation**: Each envelope gets a unique identifier using the uuid library
- **Type Safety**: Full TypeScript support with defined interfaces for requests and responses

##  Author

**Kolade Ayinde**

## 📄 License

ISC

