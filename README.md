# IntelliDine AI - Restaurant Operating System

A complete AI-powered restaurant operating system connecting customers, waiters, kitchen operations, and restaurant managers in one intelligent ecosystem.

## Features

### 🍽️ Customer Panel
- Digital menu with AI-powered recommendations
- Real-time order tracking
- Split bill functionality
- Complaint submission system
- Dining intelligence insights

### 🧑‍🍳 Waiter Panel  
- Assigned table management
- Real-time order status updates
- Guest request handling
- Table status control

### 🔥 Kitchen Display System
- Live ticket queue with priority ranking
- Order stage tracking (New → Confirmed → Preparing → Ready → Served)
- Stock alerts and inventory warnings
- SLA monitoring for delayed orders

### 📊 Manager Dashboard
- Complete restaurant overview
- AI operational copilot with actionable insights
- Live activity feed across all systems
- Customer complaint management
- QR code generation for tables
- Staff activity tracking
- Inventory management with predictive depletion
- Analytics and revenue tracking

## Role-Based Access Control

- **Customer**: Name + Mobile number → Customer panel only
- **Waiter**: Name + Mobile + Password → Waiter panel only  
- **Manager**: Email + Password → Full system access including kitchen

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or cloud instance)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (optional):
Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/intellidine_ai
```

4. Start the backend server:
```bash
npm start
```

The backend API will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to project root:
```bash
cd intellidine-ai
```

2. Start the frontend server:
```bash
node backend/serve.js
```

The frontend will be available at `http://localhost:3000`

### Running Both Servers

For development, run both servers in separate terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
node backend/serve.js
```

## Demo Credentials

### Customer Login
- Name: Any name (e.g., "Aarav Mehta")
- Mobile: Any 10-digit number (e.g., "9876543210")
- Table: Any table number (e.g., "8" or "T-8")

### Waiter Login
- Name: "Meera R." or "Arjun K." or "Priya S."
- Mobile: "9991112233" or "9992223344" or "9993334455"
- Password: "serve123"

### Manager Login
- Email: "rohan@intellidine.ai"
- Password: "owner123"

## Key Features

### 🔗 Connected Order Flow
Every order moves through the complete ecosystem:
Customer → Waiter → Kitchen → Ready → Served → Completed

### ✦ AI Operational Copilot
Manager receives actionable insights like:
- "Kitchen load is high. 6 orders are currently waiting."
- "Table turnover is slower than usual."
- "Demand for Paneer Tikka is predicted to increase during the next 2 hours."

### 📱 QR Code System
- Manager generates table-specific QR codes
- Customers scan QR to access their table's menu
- Orders are automatically associated with the correct table

### 💬 Complaint System
- Customers submit issues with type and description
- Manager receives complaints in real-time
- Full workflow: Submitted → Under Review → In Progress → Resolved

### 🎨 Dark/Light Theme
- Toggle between dark and light modes
- Theme preference persists across sessions
- Affects all panels and components

## Technology Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **State Management**: Custom state layer with localStorage fallback
- **Real-time Updates**: Custom event system for state synchronization

## Project Structure

```
intellidine-ai/
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   └── pages.css
│   └── js/
│       ├── data.js
│       └── main.js
├── backend/
│   ├── src/
│   │   ├── stateModel.js
│   │   └── defaultState.js
│   ├── server.js
│   ├── serve.js
│   └── package.json
├── customer/
│   ├── menu.html
│   ├── menu.js
│   ├── checkout.html
│   └── checkout.js
├── waiter/
│   ├── dashboard.html
│   └── waiter.js
├── kitchen/
│   ├── dashboard.html
│   └── kitchen.js
├── manager/
│   ├── dashboard.html
│   └── manager.js
├── index.html
├── login.html
└── README.md
```

## Development Notes

- The frontend uses a custom state management system that syncs with the backend API
- All role-based access is enforced both at the UI level and route level
- The system works independently with mock data when backend is unavailable
- QR codes are visually generated for demo purposes (printable format)

## License

Built for VibeAthon 6.0 - The intelligence layer for restaurants.
