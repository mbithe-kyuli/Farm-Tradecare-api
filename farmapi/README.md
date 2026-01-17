# Farmer Certification Portal - Backend API

Node.js/Express REST API for the Farmer Certification Portal. This is an optional backend implementation (bonus points feature).

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Data Store**: In-memory array (can be replaced with database)
- **UUID Generation**: uuid package

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**

   ```bash
   cd farmapi
   npm install
   ```

2. **Start the server**

   ```bash
   npm start
   ```

   Or for development with auto-reload:

   ```bash
   npm run dev
   ```

3. **Server will start on**

   ```
   http://localhost:3000
   ```

## 📡 API Endpoints

Base URL: `http://localhost:3000/api`

### 1. Register a Farmer

**POST** `/api/farmers`

Register a new farmer with pending status.

**Request Body:**
```json
{
  "name": "John Doe",
  "farmSize": "50 acres",
  "cropType": "Maize"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid-generated-id",
  "name": "John Doe",
  "farmSize": "50 acres",
  "cropType": "Maize",
  "status": "pending"
}
```

### 2. Get All Farmers (Admin)

**GET** `/api/farmers`

Get a list of all registered farmers.

**Response:** `200 OK`
```json
[
  {
    "id": "uuid-1",
    "name": "John Doe",
    "farmSize": "50 acres",
    "cropType": "Maize",
    "status": "pending"
  },
  {
    "id": "uuid-2",
    "name": "Jane Smith",
    "farmSize": "30 acres",
    "cropType": "Rice",
    "status": "certified"
  }
]
```

### 3. Update Farmer Status (Admin)

**PATCH** `/api/farmers/:id/status`

Update the certification status of a farmer.

**Request Body:**
```json
{
  "status": "certified"
}
```

**Valid Status Values:**
- `pending`
- `certified`
- `declined`

**Response:** `200 OK`
```json
{
  "id": "uuid-1",
  "name": "John Doe",
  "farmSize": "50 acres",
  "cropType": "Maize",
  "status": "certified"
}
```

**Error Response:** `404 Not Found`
```json
{
  "message": "Not found"
}
```

### 4. Get Farmer Status

**GET** `/api/farmers/:id/status`

Get the status and details of a specific farmer.

**Response:** `200 OK`
```json
{
  "id": "uuid-1",
  "name": "John Doe",
  "farmSize": "50 acres",
  "cropType": "Maize",
  "status": "pending"
}
```

**Error Response:** `404 Not Found`
```json
{
  "message": "Not found"
}
```

## 📂 Project Structure

```
farmapi/
├── server.js              # Entry point
├── src/
│   ├── app.js            # Express app configuration
│   ├── routes/
│   │   └── farmerRoutes.js    # Route definitions
│   ├── controllers/
│   │   └── farmerController.js # Request handlers
│   ├── services/
│   │   └── farmerServices.js   # Business logic
│   └── data/
│       └── farmerStore.js      # In-memory data store
└── package.json
```

## 🔧 Configuration

### Port Configuration

Default port is `3000`. You can change it by setting the `PORT` environment variable:

```bash
PORT=4000 npm start
```

### CORS

CORS is enabled by default to allow requests from the mobile app. The backend accepts requests from any origin in development.

## 💾 Data Storage

Currently uses an **in-memory array** (`farmerStore.js`). Data will be lost when the server restarts.

### To Persist Data:

1. **SQLite** (for development):
   ```bash
   npm install sqlite3
   ```

2. **PostgreSQL** (for production):
   ```bash
   npm install pg
   ```

3. **MongoDB**:
   ```bash
   npm install mongoose
   ```

Update the `farmerStore.js` and `farmerServices.js` files to use the database instead of the in-memory array.

## 🧪 Testing API Endpoints

### Using cURL

1. **Register a farmer:**
   ```bash
   curl -X POST http://localhost:3000/api/farmers \
     -H "Content-Type: application/json" \
     -d '{"name":"John Doe","farmSize":"50 acres","cropType":"Maize"}'
   ```

2. **Get all farmers:**
   ```bash
   curl http://localhost:3000/api/farmers
   ```

3. **Update farmer status:**
   ```bash
   curl -X PATCH http://localhost:3000/api/farmers/{id}/status \
     -H "Content-Type: application/json" \
     -d '{"status":"certified"}'
   ```

4. **Get farmer status:**
   ```bash
   curl http://localhost:3000/api/farmers/{id}/status
   ```

### Using Postman or Insomnia

Import the endpoints above and test them with a REST client tool.

## 🔌 Integrating with Mobile App

To connect the mobile app to this backend:

1. **Start the backend server** (this repo)
2. **Update the mobile app's Context** to make API calls instead of using AsyncStorage
3. **Create API service files** in the mobile app (optional)
4. **Update base URL** if running on a different port/host

Example API service structure:
```typescript
// farmclient/services/api.ts
const API_BASE_URL = 'http://localhost:3000/api';

export const registerFarmer = async (data) => {
  const response = await fetch(`${API_BASE_URL}/farmers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};
```

**Note**: For Android emulator, use `http://10.0.2.2:3000` instead of `localhost`.
For iOS simulator, `localhost` works fine.

## 📝 Assumptions

1. **In-Memory Storage**: Data is stored in memory and resets on server restart
2. **No Authentication**: API endpoints are open (add JWT/middleware for production)
3. **CORS Enabled**: Accepts requests from any origin (configure for production)
4. **Simple Validation**: Basic validation - add more robust validation for production

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
PORT=3001 npm start
```

### CORS Issues

Ensure CORS is enabled in `app.js`. The backend includes `cors` middleware by default.

### Data Not Persisting

The current implementation uses in-memory storage. Data will be lost on server restart. Implement a database for persistence.

## 📦 Dependencies

- `express`: ^5.2.1 - Web framework
- `cors`: ^2.8.5 - Cross-origin resource sharing
- `uuid`: ^13.0.0 - UUID generation
- `nodemon`: ^3.1.11 - Development auto-reload (dev dependency)

## 📄 License

This project was created as part of a take-home assignment for Tradecare Africa Limited.

---

**Note**: This backend is optional and provides bonus functionality. The mobile app works independently with local storage.

